const EXTENSION_ID = 'proton-vpn';

// Bridge endpoint from WCC Admin AI Scanner (Bridge Endpoint field)
// Replace <project-id> with the actual Supabase project id used by the WCC setup.
const BRIDGE_BASE_URL = 'https://<project-id>.supabase.co/functions/v1/extension-bridge';
const SNAPSHOT_URL = `${BRIDGE_BASE_URL}/snapshot`;

type WccSnapshotPayload = {
        type: 'EXT_UI_SNAPSHOT';
        extension: string;
        screen: string;
        ts: number;
        snapshot: any;
};

function buildMinimalSnapshot(): any {
        return {
                title: document.title,
                url: location.href,
                ts: Date.now(),
        };
}

async function sendSnapshot(): Promise<void> {
        const payload: WccSnapshotPayload = {
                type: 'EXT_UI_SNAPSHOT',
                extension: EXTENSION_ID,
                screen: 'popup',
                ts: Date.now(),
                snapshot: buildMinimalSnapshot(),
        };

        try {
                console.log('[WCC] Sending snapshot to bridge', SNAPSHOT_URL, payload);

                const res = await fetch(SNAPSHOT_URL, {
                        method: 'POST',
                        headers: {
                                'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(payload),
                });

                if (!res.ok) {
                        console.error('[WCC] Snapshot POST failed', res.status, await res.text());

                        return;
                }

                console.log('[WCC] Snapshot POST succeeded');
        } catch (error) {
                console.error('[WCC] Snapshot POST error', error);
        }
}

export function initWccBridge(): void {
        console.log('[WCC] Bridge init (Supabase HTTP)');
        void sendSnapshot();
}
