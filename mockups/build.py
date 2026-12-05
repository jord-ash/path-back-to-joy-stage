import pathlib
src = pathlib.Path(__file__).parent.parent / 'index.html'
html = src.read_text()
names = {'a':'Misty watercolor','b':'Ink line drawing','c':'Night storm to dawn','d':'Window frame and stepping stones','e':'Cut paper'}
def sub(h, old, new):
    assert h.count(old) == 1, old
    return h.replace(old, new)
for k in names:
    h = html
    h = sub(h, '</head>', '<link rel="stylesheet" href="mockup.css">\n</head>')
    h = sub(h, '<body>', f'<body data-opt="{k}">')
    h = sub(h, '<h1>The Path Back to Joy</h1>\n\n    <div class="stanza">', '<h1>The Path Back to Joy</h1>\n\n    <div class="win"><div class="scene" aria-hidden="true"></div>\n    <div class="stanza">')
    h = sub(h, '<p>This prayer:</p>\n    </div>\n  </section>', '<p>This prayer:</p>\n    </div>\n    </div>\n  </section>')
    h = sub(h, '<section class="verses">', '<section class="verses"><div class="scene" aria-hidden="true"></div>')
    h = sub(h, '</body>', '<script src="scenes.js"></script>\n</body>')
    (src.parent / 'mockups' / f'option-{k}.html').write_text(h)
print('ok')
