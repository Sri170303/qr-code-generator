import inquirer from 'inquirer';
import fs from 'fs';
import qr from 'qr-image';

inquirer
  .prompt([ {
    message: 'Enter your UPI ID:',
    name: 'upiId',
    type: 'input'
  }
  ])
  .then((answers) => {
    const upiId = answers.upiId;
    var qr_svg = qr.image(upiId, { type: 'png' });
    qr_svg.pipe(fs.createWriteStream('upi_qr.png'));
    fs.writeFileSync('upi_id.txt', upiId);
    console.log(`Your UPI ID is: ${upiId}`);
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });