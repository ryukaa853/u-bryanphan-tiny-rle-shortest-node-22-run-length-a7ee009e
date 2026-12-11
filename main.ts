let F=require("fs"),E=process.env,I=E.MAKEFUN_INPUT_DIR||"/input",O=E.MAKEFUN_OUTPUT_DIR||"/output",f=F.readdirSync(I)[0],a=F.readFileSync(I+"/"+f,"utf8").split("\n");
F.writeFileSync(O+"/"+f.slice(0,-3)+".out",a.splice(1,+a[0]).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join("\n"));
