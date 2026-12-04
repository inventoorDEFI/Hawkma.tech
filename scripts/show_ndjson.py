import json,sys
for l in open(sys.argv[1]):
    e=json.loads(l)
    if e['type']=='article':
        print('##',e['heading'],e['ms'],'ms err=',e['error'])
        for o in e['obligations']: print('  ',o['verified'],o['risk'],o['owner'],'|',o['title'],'|',o['quote'][:110],'|',o['deadline'])
    elif e['type']!='start': print(e)
    else: print('start mode=',e['mode'])
