import {cpSync,mkdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for(const file of ['index.html','art.js','hub.css','hub.js','logo.svg','art','fonts','holiday.mp3']){
 cpSync(file,'dist/'+file,{recursive:true})
}
