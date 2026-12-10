/* The Grand Theft - online session transport (PeerJS).
   Host-authoritative room messaging; game simulation integration lives in index.html. */
(function(){
  'use strict';
  let peer=null,hostConn=null,connections=new Map(),role='offline',localId=null;
  let scriptPromise=null;
  function loadPeer(){
    if(window.Peer)return Promise.resolve();
    if(scriptPromise)return scriptPromise;
    scriptPromise=new Promise((resolve,reject)=>{
      const s=document.createElement('script');
      s.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
      s.onload=()=>window.Peer?resolve():reject(new Error('PeerJS failed to load'));
      s.onerror=()=>reject(new Error('Could not load PeerJS'));
      document.head.appendChild(s);
    });
    return scriptPromise;
  }
  function status(next,id){role=next;localId=id||null;window.dispatchEvent(new CustomEvent('tgt-online-status',{detail:{role,localId}}));}
  function receive(message,id){window.dispatchEvent(new CustomEvent('tgt-online-message',{detail:{message,peerId:id}}));}
  function bindHostConnection(conn){
    connections.set(conn.peer,conn);
    conn.on('data',m=>receive(m,conn.peer));
    conn.on('close',()=>{connections.delete(conn.peer);});
    conn.on('error',()=>{connections.delete(conn.peer);});
    conn.on('open',()=>{
      const playerId='peer-'+conn.peer;
      receive({type:'peer-joined',payload:{playerId}},conn.peer);
      conn.send({type:'welcome',payload:{playerId}});
    });
  }
  async function host(){
    await loadPeer();disconnect();
    peer=new Peer();
    peer.on('open',id=>{localId=id;status('host',id);});
    peer.on('connection',bindHostConnection);
    peer.on('error',e=>notify('Host error: '+(e.message||'connection failed')));
    return new Promise((resolve,reject)=>{
      peer.once('open',id=>resolve(id));peer.once('error',reject);
    });
  }
  async function join(id){
    await loadPeer();disconnect();
    peer=new Peer();
    await new Promise((resolve,reject)=>{peer.once('open',resolve);peer.once('error',reject);});
    hostConn=peer.connect(String(id).trim(),{reliable:true});
    await new Promise((resolve,reject)=>{
      hostConn.once('open',resolve);hostConn.once('error',reject);
      setTimeout(()=>reject(new Error('Connection timed out')),15000);
    });
    hostConn.on('data',m=>receive(m,hostConn.peer));
    hostConn.on('close',()=>{status('offline');window.dispatchEvent(new Event('tgt-online-disconnect'));});
    status('client',peer.id);
    return peer.id;
  }
  function send(message){
    if(role==='client'&&hostConn&&hostConn.open)hostConn.send(message);
  }
  function broadcast(message,exceptId){
    if(role!=='host')return;
    for(const [id,c] of connections)if(id!==exceptId&&c.open)c.send(message);
  }
  function disconnect(){
    for(const c of connections.values())try{c.close();}catch(e){}
    connections.clear();
    if(hostConn){try{hostConn.close();}catch(e){}hostConn=null;}
    if(peer){try{peer.destroy();}catch(e){}peer=null;}
    status('offline');
  }
  function notify(message){const el=document.getElementById('tgt-online-status');if(el)el.textContent=message;}
  window.TGTOnline={host,join,send,broadcast,disconnect,get role(){return role;},get localId(){return localId;}};
  function addPanel(){
    if(document.getElementById('tgt-online-panel'))return;
    const panel=document.createElement('section');panel.id='tgt-online-panel';
    panel.innerHTML='<button id="tgt-online-toggle" type="button">ONLINE</button><div id="tgt-online-body"><div class="tgt-online-title">MULTIPLAYER SESSION</div><button id="tgt-host">HOST ROOM</button><div class="tgt-online-row"><input id="tgt-room-id" placeholder="Host room ID" autocomplete="off"><button id="tgt-join">JOIN</button></div><div id="tgt-online-room"></div><div id="tgt-online-status">Offline</div><button id="tgt-online-leave">LEAVE SESSION</button></div>';
    const style=document.createElement('style');style.textContent='#tgt-online-panel{position:fixed;right:18px;top:18px;z-index:99999;font:700 11px/1.4 Segoe UI,sans-serif;color:#eafcff;letter-spacing:.08em}#tgt-online-toggle,#tgt-online-body button{background:#101b2a;border:1px solid #27cbe8;color:#dffaff;padding:10px 13px;border-radius:5px;cursor:pointer;font-weight:800;letter-spacing:.08em}#tgt-online-body{display:none;width:260px;margin-top:7px;padding:14px;background:rgba(5,10,20,.97);border:1px solid #24445a;border-radius:8px;box-shadow:0 12px 35px #0009}#tgt-online-body.open{display:block}.tgt-online-title{margin-bottom:12px;color:#6eeaff}#tgt-online-body button{width:100%;margin:4px 0}#tgt-online-body input{min-width:0;width:155px;background:#080e18;border:1px solid #345064;color:white;padding:10px;border-radius:4px}.tgt-online-row{display:flex;gap:5px;margin:5px 0}.tgt-online-row button{width:80px!important}#tgt-online-room{padding:8px 0;color:#8dffae;word-break:break-all}#tgt-online-status{padding:6px 0;color:#a9c8d4}';
    document.head.appendChild(style);document.body.appendChild(panel);
    const body=panel.querySelector('#tgt-online-body');
    panel.querySelector('#tgt-online-toggle').onclick=()=>body.classList.toggle('open');
    panel.querySelector('#tgt-host').onclick=async()=>{try{const id=await host();panel.querySelector('#tgt-online-room').textContent='ROOM ID: '+id;notify('Share this ID with your friend.');}catch(e){notify(e.message);}};
    panel.querySelector('#tgt-join').onclick=async()=>{try{await join(panel.querySelector('#tgt-room-id').value);panel.querySelector('#tgt-online-room').textContent='Connected';notify('Connected to host.');}catch(e){notify(e.message);}};
    panel.querySelector('#tgt-online-leave').onclick=disconnect;
    window.addEventListener('tgt-online-status',e=>{notify(e.detail.role==='offline'?'Offline':e.detail.role.toUpperCase()+' SESSION');});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPanel);else addPanel();
})();