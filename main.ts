f=require('fs');
a=process.env.MAKEFUN_INPUT_DIR||'/input';
b=process.env.MAKEFUN_OUTPUT_DIR||'/output';
c=f.readdirSync(a)[0]
f.writeFileSync(b+'/'+c.replace('in','out'),(f.readFileSync(a+'/'+c)+'').replace(/\d+\n|(.)\1*/g,(m,x)=>x?m.length+x:''))
