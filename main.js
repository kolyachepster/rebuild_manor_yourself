// Окно Electron для Windows .exe
const {app,BrowserWindow}=require('electron');
function create(){
  const w=new BrowserWindow({width:1280,height:720,autoHideMenuBar:true,backgroundColor:'#1c1510',title:'Усадьба Шатилова'});
  w.loadFile('www/index.html');
  w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11')w.setFullScreen(!w.isFullScreen())});
}
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
