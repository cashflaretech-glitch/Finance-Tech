const Web3 = require('web3');
require('dotenv').config();

const web3 = new Web3(process.env.WEB3_PROVIDER);

web3.eth.net.isListening()
  .then(() => {
    console.log('✅ Web3 connected to Ethereum network');
  })
  .catch(err => {
    console.error('❌ Web3 connection error:', err);
  });

module.exports = web3;
