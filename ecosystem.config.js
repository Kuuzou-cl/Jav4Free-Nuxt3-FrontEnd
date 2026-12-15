module.exports = {
  apps: [
    {
      name: 'Jav4Free Web',
      exec_mode: 'cluster',
      instances: 'max',
      // scripts/deploy.sh points this symlink at the release being served.
      script: './releases/current/server/index.mjs',
      cwd: __dirname,
      env: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: '3000'
      }
    }
  ]
}
