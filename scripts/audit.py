"""Read local Git branches, remote tracking refs, tags and HEAD. No writes to Git."""
import subprocess, datetime as dt, csv, sys
from pathlib import Path
tz=dt.timezone(dt.timedelta(hours=7))
start=dt.datetime(2026,10,20,tzinfo=tz)
end=dt.datetime(2026,12,16,tzinfo=tz)
def git(*args):
 return subprocess.check_output(['git',*args]).decode('utf-8','replace').strip()
def safe(s):
 return "'"+s if s.lstrip().startswith(('=','+','-','@')) else s
def audit(repo):
 root=git('-C',repo,'rev-parse','--show-toplevel')
 print('Repo',root,'HEAD',git('-C',repo,'rev-parse','HEAD'),'shallow',git('-C',repo,'rev-parse','--is-shallow-repository'),file=sys.stderr)
 raw=git('-C',repo,'log','--branches','--remotes','--tags','HEAD','--format=%H%x00%aI%x00%cI%x00%an%x00%P%x00%s')
 weeks=[[] for _ in range(((end-start).days+6)//7)]
 for line in raw.split('\n'):
  sha,a,c,author,parents,subject=line.split('\0',5)
  when=dt.datetime.fromisoformat(c).astimezone(tz)
  if start<=when<end:
   weeks[(when-start).days//7].append([sha,a,c,safe(author),'merge' if ' ' in parents else 'commit',safe(subject)])
 return weeks
if __name__=='__main__':
 weeks=audit(sys.argv[1] if len(sys.argv)>1 else '.')
 w=csv.writer(sys.stdout)
 w.writerow(['week','from','through','SHA','author_date','committer_date','author','kind','subject'])
 for i,rows in enumerate(weeks):
  day=start.date()+dt.timedelta(days=i*7)
  for row in rows or [['','','','','no_local_evidence','']]:
   w.writerow([i+1,day,min(day+dt.timedelta(days=6),end.date()-dt.timedelta(days=1)),*row])
