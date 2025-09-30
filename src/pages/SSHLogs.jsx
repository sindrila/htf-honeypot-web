import {useEffect, useRef, useState} from "react";

function SSHLogs() {
    const [lines, setLines] = useState([]);
    const [status, setStatus] = useState("connecting");
    const containerRef = useRef(null);
    const wsRef = useRef(null);

    // commands stream state
    const [cmdLines, setCmdLines] = useState([]);
    const [cmdStatus, setCmdStatus] = useState("connecting");
    const cmdContainerRef = useRef(null);
    const wsCmdRef = useRef(null);

    // handle incoming raw payloads (string) from the credentials websocket
    const handleIncoming = (raw) => {
        try {
            const data = JSON.parse(raw);
            if (data.type === "initial" && Array.isArray(data.lines)) {
                setLines(data.lines);
            } else if (data.type === "append" && typeof data.line === "string") {
                setLines(prev => [...prev, data.line]);
            } else {
                setLines(prev => [...prev, JSON.stringify(data)]);
            }
        } catch (error) {
            console.debug('Failed to parse credentials ws message:', error);
            setLines(prev => [...prev, String(raw)]);
        }
    };

    // handle incoming raw payloads for the commands websocket
    const handleCommandsIncoming = (raw) => {
        try {
            const data = JSON.parse(raw);
            if (data.type === "initial" && Array.isArray(data.lines)) {
                setCmdLines(data.lines);
            } else if (data.type === "append" && typeof data.line === "string") {
                setCmdLines(prev => [...prev, data.line]);
            } else {
                setCmdLines(prev => [...prev, JSON.stringify(data)]);
            }
        } catch (error) {
            console.debug('Failed to parse commands ws message:', error);
            setCmdLines(prev => [...prev, String(raw)]);
        }
    };

    useEffect(() => {
        const url = "ws://localhost:8081/ws/credentials";
        let ws;
        let reconnectTimeout = null;
        let shouldStop = false;

        function connect() {
            setStatus("connecting");
            ws = new WebSocket(url);
            wsRef.current = ws;

            ws.onopen = () => setStatus("connected");

            ws.onmessage = (ev) => handleIncoming(ev.data);

            ws.onclose = () => {
                setStatus("disconnected");
                if (!shouldStop) reconnectTimeout = setTimeout(connect, 2000);
            };

            ws.onerror = () => setStatus("error");
        }

        connect();

        return () => {
            shouldStop = true;
            if (reconnectTimeout) clearTimeout(reconnectTimeout);
            if (wsRef.current) wsRef.current.close();
        };
    }, []);

    useEffect(() => {
        const url = "ws://localhost:8081/ws/commands";
        let ws;
        let reconnectTimeout = null;
        let shouldStop = false;

        function connect() {
            setCmdStatus("connecting");
            ws = new WebSocket(url);
            wsCmdRef.current = ws;

            ws.onopen = () => setCmdStatus("connected");

            ws.onmessage = (ev) => handleCommandsIncoming(ev.data);

            ws.onclose = () => {
                setCmdStatus("disconnected");
                if (!shouldStop) reconnectTimeout = setTimeout(connect, 2000);
            };

            ws.onerror = () => setCmdStatus("error");
        }

        connect();

        return () => {
            shouldStop = true;
            if (reconnectTimeout) clearTimeout(reconnectTimeout);
            if (wsCmdRef.current) wsCmdRef.current.close();
        };
    }, []);

    // auto-scroll to bottom when credentials lines update
    useEffect(() => {
        const el = containerRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [lines]);

    // auto-scroll to bottom when commands lines update
    useEffect(() => {
        const el = cmdContainerRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [cmdLines]);

    function getStatusClass(s) {
        if (s === 'connected') return 'bg-yellow text-brown';
        if (s === 'connecting') return 'bg-whiteish text-zinc-700';
        return 'bg-zinc-200 text-zinc-700';
    }

    const statusClass = getStatusClass(status);
    const cmdStatusClass = getStatusClass(cmdStatus);

    return (
        <div className="mx-auto max-w-6xl p-6">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-brown">SSH LLM Based Honeypot</h1>
                    <p className="mt-1 text-sm text-zinc-500">Live stream of authentication attempts, credentials and commands.</p>
                </div>

                <div className="flex items-center gap-2">
                    <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-mono ${statusClass}`}>
                        Creds: {status}
                    </div>
                    <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-mono ${cmdStatusClass}`}>
                        Cmds: {cmdStatus}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white shadow ring-1 ring-brown/10 p-4">
                    <h2 className="mb-3 text-sm font-semibold text-brown">Credentials</h2>
                    <div ref={containerRef} className="h-[60vh] overflow-auto rounded-md bg-whiteish/60 p-3">
                        {lines.length === 0 ? (
                            <div className="text-zinc-500">No credentials yet...</div>
                        ) : (
                            <pre className="whitespace-pre-wrap break-words text-sm text-zinc-800 font-mono">{lines.join('\n')}</pre>
                        )}
                    </div>
                </div>

                <div className="rounded-xl bg-white shadow ring-1 ring-brown/10 p-4">
                    <h2 className="mb-3 text-sm font-semibold text-brown">Commands</h2>
                    <div ref={cmdContainerRef} className="h-[60vh] overflow-auto rounded-md bg-whiteish/60 p-3">
                        {cmdLines.length === 0 ? (
                            <div className="text-zinc-500">No commands yet...</div>
                        ) : (
                            <pre className="whitespace-pre-wrap break-words text-sm text-zinc-800 font-mono">{cmdLines.join('\n')}</pre>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SSHLogs;
