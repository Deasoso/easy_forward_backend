const axios = require('axios');
    
exports.search = async function search(ctx) {
  const config = {
    headers: {
      'Content-Type': 'application/xml',
    },
  };
  const set = await axios.post(ctx.request.body.url, ctx.request.body.data, config);
};
