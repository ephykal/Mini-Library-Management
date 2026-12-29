import chalk from "chalk";

export class Logger {
  static info(message, ...args) {
    console.log(
      chalk.blue(`[INFO] ${new Date().toLocaleString()}: ${message}`),
      ...args
    );
  }

  static warn(message, ...args) {
    console.log(
      chalk.yellow(`[WARNING] ${new Date().toLocaleString()}: ${message}`),
      ...args
    );
  }

  static error(message, ...args) {
    console.log(
      chalk.red(`[ERROR] ${new Date().toLocaleString()}: ${message}`),
      ...args
    );
  }
}
