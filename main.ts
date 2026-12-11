let{readdirSync:r,readFileSync:f,writeFileSync:w}=require('fs'),p='/input/',i=r(p)[0]
let t=(f(p+i)+'').match(/[A-Z]+/g)||[]
w('/output/'+i.slice(0,-2)+'out',t.map(s=>
s.replace(/(.)\1*/g,m=>m.length+m[0])).join`\n`)
