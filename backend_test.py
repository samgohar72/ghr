import requests
B="https://ghr-multi-brand.preview.emergentagent.com/api/contact"
def p(label, **kw):
    r=requests.post(B, **kw, timeout=60); print(label, r.status_code, r.text[:300]); return r
good={"division":"construction","name":"Test Tester","email":"tester@example.org","message":"This is a test message from automated testing.","website":""}
p("valid", json=good)
p("missing name", json={**good,"name":""})
p("no name key", json={k:v for k,v in good.items() if k!="name"})
p("bad email", json={**good,"email":"not-an-email"})
p("short msg", json={**good,"message":"short"})
p("long name", json={**good,"name":"A"*101})
p("non-json", data="hello not json", headers={"Content-Type":"text/plain"})
p("non-json2", data="{bad", headers={"Content-Type":"application/json"})
p("honeypot", json={**good,"website":"spam"})
p("unknown division", json={**good,"division":"bogus"})
p("phone too long", json={**good,"phone":"1"*41})
for i in range(5):
    p(f"extra{i}", json=good)
