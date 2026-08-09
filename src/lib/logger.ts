type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogContext {
  [key: string]: unknown;
}

export const logger = {
  info(message: string, context?: LogContext) {
    this.log('info', message, context);
  },
  warn(message: string, context?: LogContext) {
    this.log('warn', message, context);
  },
  error(message: string, context?: LogContext) {
    this.log('error', message, context);
  },
  debug(message: string, context?: LogContext) {
    if (process.env.NODE_ENV === 'development') {
      this.log('debug', message, context);
    }
  },
  log(level: LogLevel, message: string, context?: LogContext) {
    const timestamp = new Date().toISOString();
    const formattedContext = context ? JSON.stringify(context) : '';
    const output = `[${timestamp}] [${level.toUpperCase()}] ${message} ${formattedContext}`.trim();

    switch (level) {
      case 'error':
        console.error(output);
        break;
      case 'warn':
        console.warn(output);
        break;
      default:
        console.log(output);
        break;
    }
  },
};
