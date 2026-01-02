This is a QR code generator for user messages. It allows you to create QR codes that can be scanned to reveal the encoded message.
# QR Code Generator
This project provides a simple way to generate QR codes from text messages. You can use it to create QR codes for URLs, contact information, or any other text you want to share.
## Features
- Generate QR codes from text messages
- Save QR codes as image files
- Saves the encoded message to a text file
## Installation
To use this project, you need to have nodejs installed. Then, you can clone this repository and install the required dependencies:
```bash
git clone https://github.com/Sri170303/qr-code-generator.git
cd qr-code-generator
npm install
```
## Usage
You can run the QR code generator using the following command:
```bash
node index.js
```
You will be prompted to enter a message. After entering your message, a QR code image file (qrcode.png) and a text file (message.txt) containing the encoded message will be created in the project directory.
## Dependencies
This project uses the following npm packages:
- `qrcode`: For generating QR codes
- `inquirer`: For prompting user input  
- `fs`: For file system operations
## License 
This project is licensed under the MIT License. See the LICENSE file for details.   
## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any improvements or suggestions.