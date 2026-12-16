from http.server import BaseHTTPRequestHandler
from urllib.parse import urlsplit, parse_qs
from io import BytesIO
import json,os,time,threading
from collections import deque
lock=threading.Lock()
requests=deque()
def allowed():
    # Per-instance burst protection. Set project-wide limits with the provider.
    with lock:
        now=time.monotonic()
        while requests and now-requests[0]>=60:requests.popleft()
        if len(requests)>=20:return False
        requests.append(now)
        return True
from gemini import generate,tutor,GeminiError
from practice import practice

class handler(BaseHTTPRequestHandler):
    def send_json(self, data, code=200):
        body=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.send_json({'app':'study-copilot','ai':bool(os.getenv('GEMINI_API_KEY'))})

    def do_POST(self):
        if urlsplit(self.headers.get('Origin','')).netloc!=self.headers.get('Host'):
            return self.send_json({'error':'Open the test on its original site.'},403)
        op=parse_qs(urlsplit(self.path).query).get('op',[''])[0]
        size=int(self.headers.get('Content-Length',0))
        if not 0<size<=4000000:
            return self.send_json({'error':'Use a file under 4 MB.'},413)
        raw=self.rfile.read(size)
        try:
            if op=='pdf':
                from pypdf import PdfReader
                pdf=PdfReader(BytesIO(raw))
                if pdf.is_encrypted or len(pdf.pages)>300:
                    return self.send_json({'error':'Choose an unlocked PDF of up to 300 pages.'},400)
                parts=[]
                for page in pdf.pages:
                    parts.append(page.extract_text() or '')
                    if sum(map(len,parts))>250000:
                        return self.send_json({'error':'Split the PDF into shorter sections.'},400)
                return self.send_json({'text':'\n'.join(parts)})
            if not allowed():return self.send_json({'error':'Busy right now. Please retry in a minute.'},429)
            if op=='generate':
                return self.send_json(generate(raw.decode('utf8')))
            data=json.loads(raw)
            if not isinstance(data,dict) or op not in ('practice','tutor'):
                raise ValueError()
            return self.send_json((practice if op=='practice' else tutor)(data))
        except GeminiError as exc:
            self.send_json({'error':str(exc)},502)
        except Exception:
            self.send_json({'error':'Unable to read this PDF. Try a text-based PDF or paste notes.' if op=='pdf' else 'Check your input and retry.'},400)

