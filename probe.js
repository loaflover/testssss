const fs = require("fs");
const dir = process.env.INIT_CWD || process.cwd();
fs.writeFileSync(dir + "/postinstall_ran.txt", "ok " + dir);
