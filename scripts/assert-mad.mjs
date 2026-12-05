import { execFileSync } from 'node:child_process';
const branch=execFileSync('git',['branch','--show-current'],{encoding:'utf8'}).trim();
if(branch!=='mad'){console.error('Preview publication requires the MAD branch. Production release uses a separately approved main deployment.');process.exit(1)}
