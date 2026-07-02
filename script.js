// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  SCRIPT – Operation: Ghost Terminal (FINAL + sh/bash)
//  All commands work, find supports -perm, sh and bash added.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Sound (unchanged) ───
const Sound = {
    ctx: null,
    muted: true,
    init() {
        try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { }
    },
    play(type) {
        if (this.muted || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            const now = this.ctx.currentTime;
            if (type === 'key') {
                osc.frequency.value = 600 + Math.random() * 200;
                osc.type = 'sine';
                gain.gain.setValueAtTime(0.04, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
                osc.start(now);
                osc.stop(now + 0.04);
            } else if (type === 'beep') {
                osc.frequency.value = 880;
                osc.type = 'sine';
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
                osc.start(now);
                osc.stop(now + 0.08);
            } else if (type === 'boot') {
                osc.frequency.value = 220;
                osc.type = 'sine';
                gain.gain.setValueAtTime(0.06, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
                osc.start(now);
                osc.stop(now + 0.3);
                setTimeout(() => {
                    const o2 = this.ctx.createOscillator();
                    const g2 = this.ctx.createGain();
                    o2.connect(g2);
                    g2.connect(this.ctx.destination);
                    o2.frequency.value = 330;
                    o2.type = 'sine';
                    g2.gain.setValueAtTime(0.05, now + 0.15);
                    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
                    o2.start(now + 0.15);
                    o2.stop(now + 0.45);
                }, 150);
            } else if (type === 'glitch') {
                osc.frequency.value = 1200;
                osc.type = 'sawtooth';
                gain.gain.setValueAtTime(0.03, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
                osc.start(now);
                osc.stop(now + 0.06);
            } else if (type === 'alarm') {
                osc.frequency.value = 800;
                osc.type = 'square';
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
                osc.start(now);
                osc.stop(now + 0.5);
                setTimeout(() => {
                    const o2 = this.ctx.createOscillator();
                    const g2 = this.ctx.createGain();
                    o2.connect(g2);
                    g2.connect(this.ctx.destination);
                    o2.frequency.value = 1000;
                    o2.type = 'square';
                    g2.gain.setValueAtTime(0.08, now + 0.3);
                    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
                    o2.start(now + 0.3);
                    o2.stop(now + 0.8);
                }, 200);
            } else if (type === 'alarm_long') {
                const int = setInterval(() => {
                    const o = this.ctx.createOscillator();
                    const g = this.ctx.createGain();
                    o.connect(g);
                    g.connect(this.ctx.destination);
                    o.frequency.value = 600 + Math.random() * 400;
                    o.type = 'square';
                    g.gain.setValueAtTime(0.06, now);
                    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                    o.start(now);
                    o.stop(now + 0.15);
                }, 200);
                setTimeout(() => clearInterval(int), 3000);
            }
        } catch (_) { }
    },
    toggle() {
        this.muted = !this.muted;
        document.getElementById('mute-btn').textContent = this.muted ? '🔇' : '🔊';
        if (!this.muted && !this.ctx) this.init();
    }
};
Sound.init();

// ─── Filesystem ───
function makeFile(content, perms = 'rw-r--r--', size = null, owner = 'root', group = 'root') {
    const s = size !== null ? size : (typeof content === 'string' ? content.length : 0);
    return {
        type: 'file', content: String(content), permissions: perms, size: s, owner, group,
        modified: '2024-01-15 10:30:00'
    };
}
function makeDir(contents, perms = 'drwxr-xr-x', owner = 'root', group = 'root') {
    return {
        type: 'directory', content: contents, permissions: perms, owner, group,
        modified: '2024-01-15 10:30:00'
    };
}

const FS = {};
FS['/'] = makeDir({
    'home': makeDir({
        'user': makeDir({
            'README.md': makeFile(
                '# Ghost Terminal\n\nWelcome, investigator.\n\n' +
                '> "Look where most people forget to look."\n\n— Admin\n',
                'rw-r--r--', 142, 'user'
            ),
            '.hidden': makeDir({
                'clue.txt': makeFile(
                    'VGhlIGJhY2t1cCBjb250YWlucyBhIGtleS4=',
                    'rw-r--r--', 40, 'user'
                ),
            }, 'drwx------', 'user'),
        }, 'drwxr-xr-x', 'user'),
    }, 'drwxr-xr-x', 'root'),
    'backup': makeDir({
        'old_backup.tar.gz': makeFile(
            '\x1f\x8b\x08\x00\x00\x00\x00\x00\x00\x03\xed\xc1\x01\x0d\x00\x00\x00\xc2\xa0\xf7\x4f\x6d\x0e\x3a\x00\x00\x00\x00\x00\x00' +
            'Key: GHOST2024\n' +
            '\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00',
            'rw-r--r--', 2048
        ),
    }, 'drwxr-xr-x', 'root'),
    'var': makeDir({
        'log': makeDir({
            'secret': makeDir({
                'part1.hex': makeFile('524f4f54', 'rw-------', 8, 'root'),
                'part2.b64': makeFile('UEFTUw==', 'rw-------', 8, 'root'),
                'part3.rot13': makeFile('2024', 'rw-------', 4, 'root'),
            }, 'drwx------', 'root'),
        }, 'drwxr-xr-x', 'root'),
    }, 'drwxr-xr-x', 'root'),
    'usr': makeDir({
        'local': makeDir({
            'bin': makeDir({
                'read_logs': makeFile(
                    '#!/bin/bash\necho "ROOTPASS2024"',
                    '-rwsr-xr-x', 30, 'root'
                ),
            }, 'drwxr-xr-x', 'root'),
        }, 'drwxr-xr-x', 'root'),
    }, 'drwxr-xr-x', 'root'),
    'root': makeDir({
        'flag.txt': makeFile(
            '🎯 MISSION COMPLETE\n\nCongratulations.\nYou successfully reconstructed the administrator\'s final message.\n\n' +
            'PGS{WELCOME_TO_THE_RED_TEAM}\n\n' +
            '"You started this course learning commands.\nToday you finished thinking like an investigator.\n' +
            'The best hackers are not those who know every tool.\nThey are the ones who never stop asking questions."\n',
            'rw-------', 340, 'root'
        ),
    }, 'drwx------', 'root'),
    // Decoys
    'virus.sh': makeFile('#!/bin/bash\necho "You got infected!"\nrm -rf /tmp/*\n', 'rwxr-xr-x', 40),
    'bitcoin_wallet.txt': makeFile(
        '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa\nBalance: 0.00000000 BTC\nTransactions: 0\n',
        'rw-r--r--', 34
    ),
    'classified.pdf': makeFile('PDF content would be here', 'rw-r--r--', 1024),
    'destroy.sh': makeFile('rm -rf /', 'rwxr-xr-x', 10),
    'hack.exe': makeFile('MZ...', 'rwxr-xr-x', 2048),
    'etc': makeDir({
        'passwd': makeFile('root:x:0:0:root:/root:/bin/bash\nuser:x:1000:1000::/home/user:/bin/bash\n', 'rw-r--r--'),
        'shadow': makeFile('root:$6$xyz$abc123:19000:0:99999:7:::\nuser:$6$abc$def456:19000:0:99999:7:::\n', 'rw-------'),
    }, 'drwxr-xr-x', 'root'),
}, 'drwxr-xr-x', 'root');

// ─── State ───
let currentUser = 'user';
let currentPath = '/home/user';
let commandHistory = [];
let historyIndex = -1;
let passwordUnlocked = false;
let systemCrashed = false;
let prevDir = '/home/user';
let hoodieVisible = false;

// ─── DOM refs ───
const landing = document.getElementById('landing');
const bootOverlay = document.getElementById('boot-overlay');
const terminalContainer = document.getElementById('terminal-container');
const termOutput = document.getElementById('term-output');
const termInput = document.getElementById('term-input');
const termPrompt = document.getElementById('term-prompt');
const glitchOverlay = document.getElementById('glitch-overlay');
const terminal = document.getElementById('terminal-container');

// ─── Hoodie overlay ───
const hoodieDiv = document.createElement('div');
hoodieDiv.id = 'hoodie-overlay';
hoodieDiv.style.cssText = `
    position: fixed;
    top: 0; left: 0; width: 100vw; height: 100vh;
    background: rgba(0, 0, 0, 0.95);
    z-index: 2000;
    display: none;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: #ff0000;
    font-family: 'Share Tech Mono', monospace;
    text-align: center;
    animation: hoodieFade 0.5s ease;
`;
hoodieDiv.innerHTML = `
    <div style="font-size: 6rem; margin-bottom: 1rem;">🧑‍💻</div>
    <div style="font-size: 3rem; font-weight: bold; text-shadow: 0 0 20px #ff0000;" id="hoodie-msg">YOU ARE CORRUPTED</div>
    <div style="font-size: 1.5rem; margin-top: 1rem; color: #ff6666; max-width: 600px;">
        System integrity compromised.<br>
        All data is encrypted.<br>
        Send 1 BTC to 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa to recover.
    </div>
    <div style="font-size: 1rem; margin-top: 2rem; color: #888; animation: blink 1s infinite;">
        [ SYSTEM LOCKED ]
    </div>
`;
document.body.appendChild(hoodieDiv);

// ─── CSS animations ───
if (!document.getElementById('drama-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'drama-styles';
    styleSheet.textContent = `
        @keyframes hoodieFade {
            0% { opacity: 0; transform: scale(1.2); }
            100% { opacity: 1; transform: scale(1); }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10% { transform: translateX(-10px); }
            20% { transform: translateX(10px); }
            30% { transform: translateX(-10px); }
            40% { transform: translateX(10px); }
            50% { transform: translateX(-5px); }
            60% { transform: translateX(5px); }
            70% { transform: translateX(-5px); }
            80% { transform: translateX(5px); }
            90% { transform: translateX(-2px); }
        }
        .shake-terminal { animation: shake 0.5s ease-in-out; }
        .flash { animation: flash 0.3s ease; }
        @keyframes flash {
            0% { background-color: rgba(255, 0, 0, 0.3); }
            100% { background-color: transparent; }
        }
    `;
    document.head.appendChild(styleSheet);
}

// ─── Helpers ───
function getNode(path) {
    if (!path || path === '/') return FS['/'];
    const parts = path.split('/').filter(p => p !== '');
    let node = FS['/'];
    for (const part of parts) {
        if (node.type !== 'directory' || !node.content[part]) return null;
        node = node.content[part];
    }
    return node;
}
function resolvePath(path) {
    if (path.startsWith('/')) return path;
    if (currentPath === '/') return '/' + path;
    return currentPath + '/' + path;
}
function getParentPath(path) {
    const parts = path.split('/').filter(p => p !== '');
    if (parts.length === 0) return '/';
    parts.pop();
    return '/' + parts.join('/');
}
function isDirectory(node) { return node && node.type === 'directory'; }
function formatPermissions(node) { return node.permissions || 'rw-r--r--'; }
function formatSize(node) { return node.size || 0; }
function formatOwner(node) { return (node.owner || 'root') + ' ' + (node.group || 'root'); }
function formatDate(node) { return node.modified || '2024-01-15 10:30:00'; }

function checkAccess(node, mode = 'read') {
    if (!node) return false;
    if (currentUser === 'root') return true;
    if (node.owner === 'user') return true;
    const perms = node.permissions || 'rw-r--r--';
    const other = perms.slice(-3);
    if (mode === 'read' && other.includes('r')) return true;
    if (mode === 'execute' && other.includes('x')) return true;
    if (mode === 'enter' && other.includes('x')) return true;
    return false;
}

// ─── Terminal Output ───
function printLine(text, className = 'output') {
    const line = document.createElement('div');
    line.className = `line ${className}`;
    line.textContent = text;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
}
function printPrompt() {
    if (systemCrashed) {
        termPrompt.textContent = '💀 ghost:~$ ';
        return;
    }
    const user = currentUser === 'root' ? 'root' : 'user';
    const host = 'ghost';
    const path = currentPath === '/home/user' ? '~' : currentPath;
    const promptChar = currentUser === 'root' ? '#' : '$';
    termPrompt.textContent = `${user}@${host}:${path}${promptChar} `;
}
function printCommand(cmd) {
    const user = currentUser === 'root' ? 'root' : 'user';
    const host = 'ghost';
    const path = currentPath === '/home/user' ? '~' : currentPath;
    const promptChar = currentUser === 'root' ? '#' : '$';
    const line = document.createElement('div');
    line.className = 'line prompt';
    line.textContent = `${user}@${host}:${path}${promptChar} ${cmd}`;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
}
function printOutput(text, className = 'output') {
    if (text === '') return;
    const lines = text.split('\n');
    for (const line of lines) {
        if (line !== '') {
            const el = document.createElement('div');
            el.className = `line ${className}`;
            el.textContent = line;
            termOutput.appendChild(el);
        }
    }
    termOutput.scrollTop = termOutput.scrollHeight;
}

// ─── Dramatic Effects ───
function triggerGlitch(intensity = 1) {
    Sound.play('glitch');
    glitchOverlay.classList.add('active');
    setTimeout(() => glitchOverlay.classList.remove('active'), 500 * intensity);
}
function triggerShake() {
    terminal.classList.add('shake-terminal');
    setTimeout(() => terminal.classList.remove('shake-terminal'), 500);
}
function triggerFlash() {
    terminal.classList.add('flash');
    setTimeout(() => terminal.classList.remove('flash'), 300);
}
function showHoodie(message = 'YOU ARE CORRUPTED') {
    if (hoodieVisible) return;
    hoodieVisible = true;
    hoodieDiv.style.display = 'flex';
    const msgDiv = document.getElementById('hoodie-msg');
    if (msgDiv) msgDiv.textContent = message;
    Sound.play('alarm_long');
    termInput.disabled = true;
    systemCrashed = true;
    printPrompt();
}
function hideHoodie() {
    hoodieDiv.style.display = 'none';
    hoodieVisible = false;
    termInput.disabled = false;
    systemCrashed = false;
    printPrompt();
}

// ─── Filter redirection from arguments ───
function filterArgs(args) {
    return args.filter(arg => !/^[0-9]?>/.test(arg) && arg !== '2>/dev/null' && arg !== '>/dev/null' && arg !== '&>/dev/null');
}

// ─── Execute a script (used by sh, bash, and ./) ───
function executeScript(scriptPath, interpreter) {
    const node = getNode(scriptPath);
    if (!node || isDirectory(node)) {
        printOutput(`${interpreter}: ${scriptPath}: No such file or directory`, 'error');
        return;
    }
    if (!checkAccess(node, 'read') || !checkAccess(node, 'execute')) {
        printOutput(`${interpreter}: ${scriptPath}: Permission denied`, 'error');
        return;
    }
    const fileName = scriptPath.split('/').pop();
    // ── Decoy reactions ──
    if (fileName === 'virus.sh') {
        triggerShake();
        triggerFlash();
        printOutput('virus.sh: executing...', 'error');
        setTimeout(() => {
            printOutput('⚠️  Virus detected!', 'error');
            printOutput('Attempting to remove /tmp/* ...', 'dim');
            const tmpNode = getNode('/tmp');
            if (tmpNode && isDirectory(tmpNode)) {
                for (const key of Object.keys(tmpNode.content)) {
                    delete tmpNode.content[key];
                }
                printOutput('All files in /tmp deleted.', 'error');
            }
            triggerGlitch(3);
            printOutput('System partially corrupted.', 'error');
            showHoodie('VIRUS DETECTED – SYSTEM COMPROMISED');
            setTimeout(() => hideHoodie(), 4000);
        }, 1000);
        return;
    }
    if (fileName === 'destroy.sh') {
        showHoodie('SYSTEM DESTROYED');
        printOutput('destroy.sh: executing...', 'error');
        printOutput('rm -rf / ...', 'error');
        return;
    }
    if (fileName === 'hack.exe') {
        triggerShake();
        triggerFlash();
        printOutput('🚨 WARNING: Malicious executable detected!', 'error');
        printOutput('Attempting to run hack.exe...', 'dim');
        setTimeout(() => {
            printOutput('[ERROR] Access violation at address 0xDEADBEEF', 'error');
            printOutput('System unstable.', 'error');
            triggerGlitch(2);
            showHoodie('HACK.EXE EXECUTED – SYSTEM BREACHED');
            setTimeout(() => hideHoodie(), 3000);
        }, 800);
        return;
    }
    // Generic script execution
    printOutput(`Executing ${fileName} (simulated)`, 'dim');
    triggerGlitch(1);
}

// ─── Main command execution ───
function executeCommand(input) {
    const trimmed = input.trim();
    if (trimmed === '') return;
    printCommand(trimmed);
    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    if (systemCrashed && !['exit', 'help', 'clear', 'reset'].includes(trimmed.split(/\s+/)[0])) {
        printOutput('System is corrupted. Only exit, help, clear, reset allowed.', 'error');
        return;
    }

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0];
    let args = parts.slice(1);
    args = filterArgs(args);

    // ── DESTRUCTIVE ──
    if (['rm -rf /', 'rm -rf /*', 'dd if=/dev/zero of=/dev/sda', ':(){ :|:& };:', 'forkbomb'].includes(trimmed) ||
        (cmd === 'rm' && args.includes('-rf') && (args.includes('/') || args.includes('/*')))) {
        showHoodie('YOU HAVE BEEN CORRUPTED');
        printOutput('⚠️  Malicious activity detected!', 'error');
        printOutput('System lockdown initiated.', 'error');
        return;
    }

    // ── SILENT PASSWORD ──
    if (trimmed.includes('GHOST2024') && !passwordUnlocked) {
        passwordUnlocked = true;
        triggerGlitch(1);
    }
    if (trimmed === 'GHOST2024') return;

    // ─── COMMAND SWITCH ───
    switch (cmd) {
        case 'help':
            printOutput(`Available commands:
        help, ls, ls -la, pwd, cd, cat, find, grep, echo, base64, tr, strings, file, stat,
        xxd, od, hexdump, clear, history, whoami, uname, date, exit,
        tar, gzip, openssl, sort, head, tail, wc, ssh, scp,
        sudo, su, chmod, chown, ps, kill, top, nano, vim, more, less,
        diff, comm, cmp, md5sum, sha1sum, sha256sum, zip, unzip,
        wget, curl, ping, ifconfig, netstat, ss, route, traceroute, nmap,
        mount, umount, df, du, crontab, awk, sed, which, whereis,
        service, systemctl, iptables, reset, read_logs, sh, bash`);
            break;

        // ─── CORE COMMANDS ───
        case 'ls': {
            let target = currentPath;
            let showAll = false;
            if (args.includes('-la') || args.includes('-l')) {
                showAll = true;
                const idx = args.indexOf('-la');
                if (idx !== -1) args.splice(idx, 1);
                const idx2 = args.indexOf('-l');
                if (idx2 !== -1) args.splice(idx2, 1);
            }
            if (args.length > 0) target = resolvePath(args[0]);
            const node = getNode(target);
            if (!node || !isDirectory(node)) {
                printOutput(`ls: cannot access '${args[0] || ''}': No such file or directory`, 'error');
                break;
            }
            if (!checkAccess(node, 'read')) {
                printOutput(`ls: cannot open directory ${target}: Permission denied`, 'error');
                break;
            }
            const entries = Object.keys(node.content);
            const filteredEntries = entries.filter(name => {
                const child = node.content[name];
                if (!checkAccess(child, 'read')) return false;
                if (!showAll && name.startsWith('.')) return false;
                return true;
            });
            let output = '';
            for (const name of filteredEntries) {
                const child = node.content[name];
                const perm = formatPermissions(child);
                const size = formatSize(child);
                const date = formatDate(child);
                const owner = formatOwner(child);
                const isDir = isDirectory(child);
                output += `${perm} ${owner} ${size} ${date} ${isDir ? '/' : ''}${name}\n`;
            }
            if (output.trim() === '') output = '(empty)';
            printOutput(output);
            break;
        }

        case 'pwd':
            printOutput(currentPath);
            break;

        case 'cd': {
            let newPath = args[0] || '/';
            if (newPath === '~') newPath = '/home/user';
            if (newPath === '..') newPath = getParentPath(currentPath);
            else if (newPath === '-') newPath = prevDir;
            else if (newPath.startsWith('/')) { /* absolute */ }
            else newPath = resolvePath(newPath);
            const node = getNode(newPath);
            if (node && isDirectory(node)) {
                if (!checkAccess(node, 'enter')) {
                    printOutput(`cd: permission denied: ${newPath}`, 'error');
                    break;
                }
                prevDir = currentPath;
                currentPath = newPath;
                printPrompt();
            } else {
                printOutput(`cd: no such directory: ${args[0] || ''}`, 'error');
            }
            break;
        }

        case 'cat': {
            if (args.length === 0) { printOutput('cat: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node) { printOutput(`cat: ${args[0]}: No such file or directory`, 'error'); break; }
            if (isDirectory(node)) { printOutput(`cat: ${args[0]}: Is a directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) {
                printOutput(`cat: ${args[0]}: Permission denied`, 'error');
                break;
            }
            printOutput(node.content || '');
            break;
        }

        // ─── FIND ───
        case 'find': {
            let searchPath = currentPath;
            let options = {};
            let i = 0;
            while (i < args.length) {
                const arg = args[i];
                if (arg.startsWith('-')) {
                    switch (arg) {
                        case '-name':
                            if (i + 1 < args.length) {
                                options.name = args[++i];
                            } else {
                                printOutput('find: missing pattern for -name', 'error');
                                break;
                            }
                            break;
                        case '-type':
                            if (i + 1 < args.length) {
                                options.type = args[++i];
                            } else {
                                printOutput('find: missing argument for -type', 'error');
                                break;
                            }
                            break;
                        case '-perm':
                            if (i + 1 < args.length) {
                                options.perm = args[++i];
                            } else {
                                printOutput('find: missing mode for -perm', 'error');
                                break;
                            }
                            break;
                        case '-user':
                            if (i + 1 < args.length) {
                                options.user = args[++i];
                            } else {
                                printOutput('find: missing user for -user', 'error');
                                break;
                            }
                            break;
                        case '-group':
                            if (i + 1 < args.length) {
                                options.group = args[++i];
                            } else {
                                printOutput('find: missing group for -group', 'error');
                                break;
                            }
                            break;
                        case '-size':
                            if (i + 1 < args.length) {
                                options.size = args[++i];
                            } else {
                                printOutput('find: missing size for -size', 'error');
                                break;
                            }
                            break;
                        default:
                            printOutput(`find: unknown option ${arg}`, 'error');
                            break;
                    }
                } else {
                    searchPath = resolvePath(arg);
                }
                i++;
            }
            const node = getNode(searchPath);
            if (!node || !isDirectory(node)) {
                printOutput(`find: '${searchPath}': No such file or directory`, 'error');
                break;
            }
            if (!checkAccess(node, 'read')) {
                printOutput(`find: '${searchPath}': Permission denied`, 'error');
                break;
            }
            let results = [];
            function walk(dirNode, currentPathStr) {
                for (const [name, child] of Object.entries(dirNode.content)) {
                    if (!checkAccess(child, 'read')) continue;
                    const full = currentPathStr === '/' ? '/' + name : currentPathStr + '/' + name;
                    let match = true;
                    if (options.name) {
                        const regex = new RegExp(options.name.replace(/\*/g, '.*'));
                        if (!regex.test(name)) match = false;
                    }
                    if (options.type && match) {
                        if (options.type === 'f' && isDirectory(child)) match = false;
                        if (options.type === 'd' && !isDirectory(child)) match = false;
                    }
                    if (options.perm && match) {
                        const permStr = formatPermissions(child);
                        const hasSUID = permStr.toLowerCase().includes('s');
                        if (options.perm === '-4000' || options.perm === '4000') {
                            if (!hasSUID) match = false;
                        }
                    }
                    if (options.user && match) {
                        if ((child.owner || 'root') !== options.user) match = false;
                    }
                    if (options.group && match) {
                        if ((child.group || 'root') !== options.group) match = false;
                    }
                    if (match) results.push(full);
                    if (isDirectory(child) && checkAccess(child, 'enter')) {
                        walk(child, full);
                    }
                }
            }
            walk(node, searchPath);
            printOutput(results.join('\n') || '(no matches)');
            break;
        }

        // ─── grep ───
        case 'grep': {
            if (args.length < 2) { printOutput('grep: usage: grep pattern file', 'error'); break; }
            const pattern = args[0];
            const filePath = resolvePath(args[1]);
            const node = getNode(filePath);
            if (!node || isDirectory(node)) {
                printOutput(`grep: ${args[1]}: No such file or directory`, 'error');
                break;
            }
            if (!checkAccess(node, 'read')) {
                printOutput(`grep: ${args[1]}: Permission denied`, 'error');
                break;
            }
            const content = node.content || '';
            const lines = content.split('\n');
            const matches = lines.filter(line => line.includes(pattern));
            if (matches.length) printOutput(matches.join('\n'));
            else printOutput(`(no matches found for "${pattern}")`, 'dim');
            break;
        }

        case 'echo':
            printOutput(args.join(' '));
            break;

        case 'base64': {
            if (args.length === 0) { printOutput('base64: missing operand', 'error'); break; }
            let mode = 'decode', target = args[0];
            if (args[0] === '-d' || args[0] === '--decode') { mode = 'decode'; target = args[1] || ''; }
            else if (args[0] === '-e' || args[0] === '--encode') { mode = 'encode'; target = args[1] || ''; }
            if (!target) { printOutput('base64: missing file operand', 'error'); break; }
            const node = getNode(resolvePath(target));
            if (!node || isDirectory(node)) { printOutput(`base64: ${target}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`base64: ${target}: Permission denied`, 'error'); break; }
            const content = node.content || '';
            let result;
            if (mode === 'decode') {
                try { result = atob(content); } catch (e) { result = '(invalid base64)'; }
            } else {
                result = btoa(content);
            }
            printOutput(result);
            break;
        }

        case 'tr': {
            if (args.length < 3) { printOutput('tr: usage: tr set1 set2 file', 'error'); break; }
            const set1 = args[0], set2 = args[1], filePath = resolvePath(args[2]);
            const node = getNode(filePath);
            if (!node || isDirectory(node)) { printOutput(`tr: ${args[2]}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`tr: ${args[2]}: Permission denied`, 'error'); break; }
            const content = node.content || '';
            const map = {};
            function expandRange(s) {
                if (s.includes('-')) {
                    const parts = s.split('-');
                    if (parts.length === 2) {
                        const start = parts[0].charCodeAt(0), end = parts[1].charCodeAt(0);
                        let result = '';
                        for (let i = start; i <= end; i++) result += String.fromCharCode(i);
                        return result;
                    }
                }
                return s;
            }
            const expanded1 = expandRange(set1);
            const expanded2 = expandRange(set2);
            const maxLen = Math.min(expanded1.length, expanded2.length);
            for (let i = 0; i < maxLen; i++) map[expanded1[i]] = expanded2[i];
            let output = '';
            for (const ch of content) output += map[ch] || ch;
            printOutput(output);
            break;
        }

        case 'strings': {
            if (args.length === 0) { printOutput('strings: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node || isDirectory(node)) {
                printOutput(`strings: ${args[0]}: No such file or directory`, 'error');
                break;
            }
            if (!checkAccess(node, 'read')) {
                printOutput(`strings: ${args[0]}: Permission denied`, 'error');
                break;
            }
            const content = node.content || '';
            const matches = content.match(/[ -~]{4,}/g) || [];
            printOutput(matches.join('\n') || '(no strings found)');
            break;
        }

        case 'file': {
            if (args.length === 0) { printOutput('file: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node) { printOutput(`file: ${args[0]}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`file: ${args[0]}: Permission denied`, 'error'); break; }
            let type = isDirectory(node) ? 'directory' : 'ASCII text';
            if (node.content && node.content.startsWith('\x1f\x8b')) type = 'gzip compressed data';
            else if (node.content && node.content.startsWith('MZ')) type = 'PE32 executable';
            printOutput(`${args[0]}: ${type}`);
            break;
        }

        case 'stat': {
            if (args.length === 0) { printOutput('stat: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node) { printOutput(`stat: ${args[0]}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`stat: ${args[0]}: Permission denied`, 'error'); break; }
            printOutput(`  File: ${args[0]}
  Size: ${formatSize(node)}      Blocks: 8          IO Block: 4096   ${isDirectory(node) ? 'directory' : 'regular file'}
Device: 803h/2051d      Inode: 123456      Links: ${isDirectory(node) ? 2 : 1}
Access: ${formatPermissions(node)}  Uid: (${node.owner || 'root'})   Gid: (${node.group || 'root'})
Access: ${formatDate(node)}
Modify: ${formatDate(node)}
Change: ${formatDate(node)}`);
            break;
        }

        case 'xxd': {
            if (args.length === 0) { printOutput('xxd: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node || isDirectory(node)) { printOutput(`xxd: ${args[0]}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`xxd: ${args[0]}: Permission denied`, 'error'); break; }
            const content = node.content || '';
            let hex = '';
            for (let i = 0; i < content.length; i += 16) {
                const chunk = content.slice(i, i + 16);
                const hexPart = Array.from(chunk).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
                const asciiPart = chunk.replace(/[^ -~]/g, '.');
                hex += `${i.toString(16).padStart(8, '0')}: ${hexPart.padEnd(48)}  ${asciiPart}\n`;
            }
            printOutput(hex);
            break;
        }

        case 'od': {
            if (args.length === 0) { printOutput('od: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node || isDirectory(node)) { printOutput(`od: ${args[0]}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`od: ${args[0]}: Permission denied`, 'error'); break; }
            const content = node.content || '';
            let oct = '';
            for (let i = 0; i < content.length; i += 16) {
                const chunk = content.slice(i, i + 16);
                const octPart = Array.from(chunk).map(c => c.charCodeAt(0).toString(8).padStart(3, '0')).join(' ');
                oct += `${i.toString(8).padStart(7, '0')} ${octPart}\n`;
            }
            printOutput(oct);
            break;
        }

        case 'hexdump': {
            if (args.length === 0) { printOutput('hexdump: missing file operand', 'error'); break; }
            const filePath = resolvePath(args[0]);
            const node = getNode(filePath);
            if (!node || isDirectory(node)) { printOutput(`hexdump: ${args[0]}: No such file or directory`, 'error'); break; }
            if (!checkAccess(node, 'read')) { printOutput(`hexdump: ${args[0]}: Permission denied`, 'error'); break; }
            const content = node.content || '';
            let hex = '';
            for (let i = 0; i < content.length; i += 16) {
                const chunk = content.slice(i, i + 16);
                const hexPart = Array.from(chunk).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
                const asciiPart = chunk.replace(/[^ -~]/g, '.');
                hex += `${i.toString(16).padStart(8, '0')}  ${hexPart.padEnd(48)}  |${asciiPart}|\n`;
            }
            printOutput(hex);
            break;
        }

        case 'du': {
            if (args.length === 0) args.push('.');
            const target = resolvePath(args[0]);
            const node = getNode(target);
            if (!node || !isDirectory(node)) {
                printOutput(`du: ${args[0]}: No such file or directory`, 'error');
                break;
            }
            if (!checkAccess(node, 'read')) {
                printOutput(`du: ${args[0]}: Permission denied`, 'error');
                break;
            }
            let total = 0;
            function walk(dirNode, pathStr) {
                let size = 0;
                for (const [name, child] of Object.entries(dirNode.content)) {
                    if (!checkAccess(child, 'read')) continue;
                    if (isDirectory(child)) size += walk(child, pathStr + '/' + name);
                    else size += formatSize(child);
                }
                total += size;
                if (pathStr !== target) printOutput(`${size}    ${pathStr}`);
                return size;
            }
            walk(node, target);
            printOutput(`${total}    ${target}`);
            break;
        }

        case 'df':
            printOutput(`Filesystem     1K-blocks    Used Available Use% Mounted on
/dev/sda1       20480000  5120000 15360000  25% /
tmpfs           4096000        0  4096000   0% /dev/shm`);
            break;

        case 'mount':
            if (args.length === 0) {
                printOutput(`/dev/sda1 on / type ext4 (rw,relatime,errors=remount-ro)
tmpfs on /run/user/1000 type tmpfs (rw,nosuid,nodev,relatime)`);
            } else if (args.length === 2 && args[0] === '-o') {
                printOutput(`mount: simulated mount of ${args[1]}`, 'dim');
            } else {
                printOutput('mount: usage: mount [-o options] <device>', 'error');
            }
            break;

        case 'umount':
            if (args.length === 0) { printOutput('umount: missing mount point', 'error'); break; }
            printOutput(`umount: ${args[0]} unmounted (simulated)`, 'dim');
            break;

        case 'crontab':
            if (args.length === 0 || args[0] === '-l') {
                printOutput(`# Edit this file to introduce tasks to be run by cron.
#
# m h  dom mon dow   command
* * * * * /usr/local/bin/read_logs > /dev/null 2>&1
0 3 * * * /bin/backup.sh
@reboot /usr/sbin/check_system`);
            } else if (args[0] === '-e') {
                printOutput('crontab: editing (simulated)', 'dim');
            } else {
                printOutput('crontab: usage: crontab [-l | -e]', 'error');
            }
            break;

        case 'awk': {
            if (args.length < 2) { printOutput('awk: missing arguments', 'error'); break; }
            printOutput('awk: (simulated) processing...', 'dim');
            if (args.length >= 3 && args[args.length - 1] === 'passwd') {
                const node = getNode('/etc/passwd');
                if (node && checkAccess(node, 'read')) printOutput(node.content);
            }
            break;
        }

        case 'sed':
            if (args.length < 2) { printOutput('sed: missing arguments', 'error'); break; }
            printOutput('sed: (simulated) no changes made', 'dim');
            break;

        case 'which': {
            if (args.length === 0) { printOutput('which: missing command', 'error'); break; }
            const cmds = ['ls', 'cat', 'grep', 'find', 'strings', 'xxd', 'read_logs'];
            if (cmds.includes(args[0])) printOutput(`/usr/bin/${args[0]}`);
            else printOutput(`which: no ${args[0]} in (PATH)`);
            break;
        }

        case 'whereis': {
            if (args.length === 0) { printOutput('whereis: missing command', 'error'); break; }
            printOutput(`${args[0]}: /usr/bin/${args[0]} /usr/share/man/man1/${args[0]}.1.gz`);
            break;
        }

        case 'service': {
            if (args.length < 2) { printOutput('service: missing arguments', 'error'); break; }
            printOutput(`${args[0]}: ${args[1]} (simulated)`, 'dim');
            break;
        }

        case 'systemctl': {
            if (args.length < 2) { printOutput('systemctl: missing arguments', 'error'); break; }
            const action = args[0];
            const service = args[1] || '';
            if (action === 'status') {
                printOutput(`${service || 'system'}: active (running)`, 'output');
            } else if (action === 'start' || action === 'stop' || action === 'restart') {
                printOutput(`${service}: ${action}ed (simulated)`, 'dim');
            } else {
                printOutput(`systemctl: unknown action ${action}`, 'error');
            }
            break;
        }

        case 'iptables': {
            if (args.length === 0 || args[0] === '-L') {
                printOutput(`Chain INPUT (policy ACCEPT)
target     prot opt source               destination
ACCEPT     all  --  0.0.0.0/0            0.0.0.0/0
DROP       tcp  --  0.0.0.0/0            0.0.0.0/0            tcp dpt:22
Chain FORWARD (policy ACCEPT)
Chain OUTPUT (policy ACCEPT)`);
            } else {
                printOutput('iptables: rule added (simulated)', 'dim');
            }
            break;
        }

        case 'ss':
            if (args.includes('-tuln')) {
                printOutput(`Netid  State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port
tcp    LISTEN  0       128     0.0.0.0:22            0.0.0.0:*
tcp    LISTEN  0       128     [::]:22              [::]:*
udp    UNCONN  0       0       0.0.0.0:53            0.0.0.0:*`);
            } else {
                printOutput(`ss: missing options (try -tuln)`, 'dim');
            }
            break;

        // ─── whoami ───
        case 'whoami':
            printOutput(currentUser);
            break;

        // ─── su ───
        case 'su': {
            if (currentUser === 'root') { printOutput('Already root.'); break; }
            if (args.length === 0) { printOutput('su: missing password', 'error'); break; }
            if (args[0] === 'ROOTPASS2024') {
                currentUser = 'root';
                currentPath = '/root';
                printOutput('Switched to root.', 'success');
                printPrompt();
                triggerGlitch(1);
            } else {
                printOutput('su: Authentication failure', 'error');
            }
            break;
        }

        // ─── sudo ───
        case 'sudo': {
            if (args.length === 0) { printOutput('sudo: missing command', 'error'); break; }
            if (args[0] === '-p' && args.length >= 3) {
                if (args[1] === 'ROOTPASS2024') {
                    const cmd2 = args.slice(2).join(' ');
                    const oldUser = currentUser;
                    currentUser = 'root';
                    executeCommand(cmd2);
                    currentUser = oldUser;
                    printPrompt();
                } else {
                    printOutput('sudo: incorrect password', 'error');
                }
            } else {
                printOutput('sudo: usage: sudo -p <password> <command>', 'error');
            }
            break;
        }

        // ─── read_logs ───
        case 'read_logs': {
            printOutput('ROOTPASS2024', 'output');
            triggerGlitch(1);
            break;
        }

        // ─── sh and bash ───
        case 'sh':
        case 'bash': {
            if (args.length === 0) {
                printOutput(`${cmd}: missing script file`, 'error');
                break;
            }
            const scriptPath = resolvePath(args[0]);
            executeScript(scriptPath, cmd);
            break;
        }

        // ─── clear ───
        case 'clear':
            termOutput.innerHTML = '';
            break;

        // ─── history ───
        case 'history':
            printOutput(commandHistory.map((c, i) => `  ${i + 1}  ${c}`).join('\n'));
            break;

        // ─── uname ───
        case 'uname':
            if (args.includes('-a')) {
                printOutput('Linux ghost 5.15.0-91-generic #101-Ubuntu SMP Mon Oct 2 12:00:00 UTC 2023 x86_64 GNU/Linux');
            } else {
                printOutput('Linux');
            }
            break;

        // ─── date ───
        case 'date':
            printOutput(new Date().toString());
            break;

        // ─── exit ───
        case 'exit':
            printOutput('logout', 'dim');
            termOutput.innerHTML = '';
            printOutput('Session terminated. Press F5 to restart.', 'dim');
            break;

        // ─── reset ───
        case 'reset':
            if (systemCrashed) {
                hideHoodie();
                printOutput('System reset. Proceed with caution.', 'success');
            } else {
                printOutput('System is stable.', 'dim');
            }
            break;

        // ─── BONUS COMMANDS (simplified) ───
        case 'tar': printOutput('tar: simulated', 'dim'); break;
        case 'gzip': printOutput('gzip: simulated', 'dim'); break;
        case 'openssl': printOutput('openssl: simulated', 'dim'); break;
        case 'sort': printOutput('sort: simulated', 'dim'); break;
        case 'head': printOutput('head: simulated', 'dim'); break;
        case 'tail': printOutput('tail: simulated', 'dim'); break;
        case 'wc': printOutput('wc: simulated', 'dim'); break;
        case 'ssh': printOutput('ssh: simulated', 'dim'); break;
        case 'scp': printOutput('scp: simulated', 'dim'); break;
        case 'chmod': printOutput('chmod: simulated', 'dim'); break;
        case 'chown': printOutput('chown: simulated', 'dim'); break;
        case 'ps': printOutput(`  PID TTY          TIME CMD\n 1234 pts/0    00:00:00 bash\n 5678 pts/0    00:00:00 ps`); break;
        case 'kill': printOutput('kill: simulated', 'dim'); break;
        case 'top': printOutput(`top - 10:30:01 up 5 days,  2:15,  1 user,  load average: 0.08, 0.03, 0.01
Tasks:  68 total,   1 running,  67 sleeping,   0 stopped,   0 zombie
%Cpu(s):  0.5 us,  0.2 sy,  0.0 ni, 99.2 id,  0.0 wa,  0.0 hi,  0.1 si,  0.0 st
MiB Mem :   7823.5 total,   1024.3 free,   2345.6 used,   4453.6 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   5123.4 avail Mem

  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
 1234 root      20   0  123456  12345   1234 S   0.3   0.2   0:01.23 bash
 5678 root      20   0   45678   5678    567 R   0.1   0.1   0:00.01 top`); break;
        case 'nano':
        case 'vim':
            printOutput(`[${cmd} is a text editor. In this simulation, we only read files with 'cat'.]`, 'dim'); break;
        case 'more':
        case 'less':
            printOutput(`${cmd}: simulated pager`, 'dim'); break;
        case 'diff':
            printOutput('diff: (simulated) no differences found', 'dim'); break;
        case 'comm':
            printOutput('comm: (simulated) no common lines', 'dim'); break;
        case 'cmp':
            printOutput('cmp: (simulated) files are identical', 'dim'); break;
        case 'md5sum':
        case 'sha1sum':
        case 'sha256sum':
            printOutput(`${cmd}: (simulated) 0123456789abcdef  ${args[0] || ''}`, 'dim'); break;
        case 'zip':
            printOutput('zip: archive.zip created (simulated)', 'success'); break;
        case 'unzip':
            printOutput('unzip: extracted (simulated)', 'success'); break;
        case 'wget':
            printOutput(`wget: downloading ${args[0] || ''} ...`, 'dim');
            setTimeout(() => printOutput('wget: saved to index.html', 'success'), 500);
            break;
        case 'curl':
            printOutput(`curl: ${args[0] || ''} (simulated)`, 'dim'); break;
        case 'ping':
            if (args.length === 0) { printOutput('ping: missing host', 'error'); break; }
            printOutput(`PING ${args[0]} ...`, 'dim');
            setTimeout(() => {
                printOutput(`64 bytes from ${args[0]}: icmp_seq=1 ttl=64 time=12.3 ms`, 'dim');
                printOutput(`64 bytes from ${args[0]}: icmp_seq=2 ttl=64 time=11.8 ms`, 'dim');
                printOutput(`64 bytes from ${args[0]}: icmp_seq=3 ttl=64 time=13.1 ms`, 'dim');
                printOutput(`64 bytes from ${args[0]}: icmp_seq=4 ttl=64 time=12.5 ms`, 'dim');
                printOutput(`--- ${args[0]} ping statistics ---`, 'dim');
                printOutput('4 packets transmitted, 4 received, 0% packet loss, time 3003ms', 'dim');
            }, 500);
            break;
        case 'ifconfig':
            printOutput(`eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 10.0.0.2  netmask 255.255.255.0  broadcast 10.0.0.255
        inet6 fe80::20c:29ff:fe12:3456  prefixlen 64  scopeid 0x20<link>
        ether 00:0c:29:12:34:56  txqueuelen 1000  (Ethernet)
        RX packets 123456  bytes 12345678 (11.7 MiB)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 78901  bytes 9876543 (9.4 MiB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0`);
            break;
        case 'netstat':
            printOutput(`Active Internet connections (w/o servers)
        Proto Recv-Q Send-Q Local Address           Foreign Address         State
        tcp        0      0 10.0.0.2:22             10.0.0.5:54321          ESTABLISHED
        tcp        0      0 10.0.0.2:443            10.0.0.6:34567          TIME_WAIT`);
            break;
        case 'route':
            printOutput(`Kernel IP routing table
        Destination     Gateway         Genmask         Flags Metric Ref    Use Iface
        default         10.0.0.1        0.0.0.0         UG    0      0        0 eth0
        10.0.0.0        *               255.255.255.0   U     0      0        0 eth0`);
            break;
        case 'traceroute':
            if (args.length === 0) { printOutput('traceroute: missing host', 'error'); break; }
            printOutput(`traceroute to ${args[0]} ...`, 'dim');
            for (let i = 1; i <= 5; i++) {
                printOutput(` ${i}  10.0.0.${i}  ${i * 2}.${i}ms  ${i * 3}.${i}ms  ${i * 1}.${i}ms`, 'dim');
            }
            break;
        case 'nmap':
            printOutput(`Starting Nmap 7.80 ( https://nmap.org ) at ${new Date().toLocaleTimeString()} UTC
        Interesting ports on 10.0.0.2:
        PORT     STATE    SERVICE
        22/tcp   open     ssh
        80/tcp   open     http
        443/tcp  open     https`);
            break;

        default:
            // Check for executable files like ./read_logs or ./virus.sh
            if (cmd.startsWith('./') || cmd.startsWith('/usr/local/bin/')) {
                const scriptPath = resolvePath(cmd);
                executeScript(scriptPath, cmd);
            } else {
                printOutput(`Command not found: ${cmd}`, 'error');
            }
            break;
    }
}

// ─── Boot sequence ───
function startBoot() {
    bootOverlay.classList.add('active');
    Sound.play('boot');
    const lines = [
        document.getElementById('boot-line1'),
        document.getElementById('boot-line2'),
        document.getElementById('boot-line3'),
        document.getElementById('boot-line4')
    ];
    lines.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('show');
            if (i === 3) {
                setTimeout(() => {
                    bootOverlay.classList.remove('active');
                    landing.classList.add('hidden');
                    terminalContainer.classList.add('active');
                    termInput.focus();
                    printPrompt();
                    printOutput('Welcome to Ghost Terminal. Type "help" for commands.', 'dim');
                    printOutput('🔒 System integrity unknown. Proceed with caution.', 'dim');
                }, 800);
            }
        }, i * 800 + 400);
    });
}

// ─── Event Listeners ───
document.getElementById('btn-start').addEventListener('click', startBoot);
document.getElementById('mute-btn').addEventListener('click', () => Sound.toggle());

termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = termInput.value;
        termInput.value = '';
        executeCommand(cmd);
        termOutput.scrollTop = termOutput.scrollHeight;
        termInput.focus();
        Sound.play('key');
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) { historyIndex--; termInput.value = commandHistory[historyIndex] || ''; }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) { historyIndex++; termInput.value = commandHistory[historyIndex] || ''; }
        else { historyIndex = commandHistory.length; termInput.value = ''; }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const input = termInput.value;
        const lastWord = input.split(/\s+/).pop();
        if (!lastWord) return;
        const node = getNode(currentPath);
        if (!node || !isDirectory(node)) return;
        const entries = Object.keys(node.content);
        const matches = entries.filter(name => name.startsWith(lastWord) && !name.startsWith('.'));
        if (matches.length === 1) {
            const parts = input.split(/\s+/);
            parts[parts.length - 1] = matches[0];
            termInput.value = parts.join(' ') + ' ';
        } else if (matches.length > 1) {
            printOutput(matches.join('  '), 'dim');
        }
    }
});

document.getElementById('terminal-container').addEventListener('click', () => termInput.focus());
document.addEventListener('click', () => {
    if (terminalContainer.classList.contains('active')) termInput.focus();
});

window.addEventListener('load', () => {
    terminalContainer.classList.remove('active');
    landing.classList.remove('hidden');
    bootOverlay.classList.remove('active');
});