const schedule = require('node-schedule');

exports.initTimeoutJobs = async function initTimeoutJobs() {
  // schedule.scheduleJob('0/5 * * * * *', () => { // this guy calls cron
  //   getcoinprice()
  //     .then()
  //     .catch(error => {
  //       console.log('error in searchvoice'); // eslint-disable-line no-console
  //       console.error(error); // eslint-disable-line no-console
  //     });
  // });
  return true;
};