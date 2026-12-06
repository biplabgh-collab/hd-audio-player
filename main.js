const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1020,height:900,minWidth:700,title:'HD Audio Player',autoHideMenuBar:true,backgroundColor:'#0d0b1e',webPreferences:{autoplayPolicy:'no-user-gesture-required'}});w.loadFile('index.html')});
app.on('window-all-closed',()=>app.quit());
