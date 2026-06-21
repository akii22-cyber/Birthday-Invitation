import re

with open('form.html', 'rb') as f:
    d = f.read()

t = d.decode('utf-8', 'ignore')
idx = t.find('FB_PUBLIC_LOAD_DATA_')
print('Found at index:', idx)

start = idx + len('FB_PUBLIC_LOAD_DATA_ = ')
chunk = t[start:start+2000]
print('RAW CHUNK:')
print(chunk)
