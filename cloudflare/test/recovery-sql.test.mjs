import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

test('recuperación revoca sesiones, consume código y rechaza login obsoleto',()=>{
  const db=new DatabaseSync(':memory:');
  try{
    for(const file of ['0001_initial.sql','0002_recovery.sql'])db.exec(readFileSync(new URL('../migrations/'+file,import.meta.url),'utf8'));
    db.prepare('INSERT INTO accounts(id,username,password_hash,salt,created_at,recovery_hash) VALUES(?,?,?,?,?,?)').run('fixture','fixture','old','salt',1,'old-code');
    const issue=db.prepare('INSERT INTO auth_sessions(token_hash,user_id,expires_at,created_at) SELECT ?,id,?,? FROM accounts WHERE id=? AND password_version=? AND disabled=0');
    assert.equal(issue.run('one',99,1,'fixture',1).changes,1);
    assert.equal(issue.run('two',99,1,'fixture',1).changes,1);
    const recover=db.prepare('UPDATE accounts SET password_hash=?,salt=?,recovery_hash=?,password_version=password_version+1 WHERE username=? AND recovery_hash=? AND disabled=0 RETURNING id');
    assert.equal(recover.get('new','new-salt','next-code','fixture','old-code').id,'fixture');
    assert.equal(db.prepare('SELECT count(*) AS n FROM auth_sessions').get().n,0);
    assert.equal(recover.get('wrong','wrong','wrong','fixture','old-code'),undefined);
    assert.equal(issue.run('stale',99,1,'fixture',1).changes,0);
    assert.equal(issue.run('fresh',99,1,'fixture',2).changes,1);
    assert.equal(db.prepare('SELECT password_hash FROM accounts').get().password_hash,'new');
  }finally{db.close()}
});
