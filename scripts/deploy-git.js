/* global hexo */
'use strict';

const path = require('path');
const { spawn } = require('hexo-util');

hexo.extend.deployer.register('git', function() {
  const script = path.join(hexo.base_dir, 'deploy.sh');

  return spawn('bash', [script], {
    cwd: hexo.base_dir,
    stdio: 'inherit',
    verbose: true
  });
});
