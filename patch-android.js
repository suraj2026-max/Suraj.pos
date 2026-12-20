// run once after `npx cap add android`: camera permission + version 1.01
const fs=require('fs');
const mp='android/app/src/main/AndroidManifest.xml';
let m=fs.readFileSync(mp,'utf8');
if(!m.includes('android.permission.CAMERA')){
  m=m.replace('</manifest>','    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>');
  fs.writeFileSync(mp,m);
}
const gp='android/app/build.gradle';
let g=fs.readFileSync(gp,'utf8');
g=g.replace(/versionCode\s+\d+/,'versionCode 101').replace(/versionName\s+"[^"]*"/,'versionName "1.01"');
g=g.replace(/(buildTypes\s*\{\s*release\s*\{)/,'$1\n            shrinkResources false');
fs.writeFileSync(gp,g);
console.log('android patched: camera + version 1.01');
