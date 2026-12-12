import * as bin from './bin'

const commandSet = new Set(["clear", ...Object.keys(bin)]);

export const commandExists = (command: string) => commandSet.has(command.split(' ')[0]);