/**
 * Creates a PeerJS instance configured with Metered TURN servers
 * so WebRTC connections work across strict NATs and school Wi-Fi.
 */
function createGolfPeer(customId) {
  const options = {
    config: {
      iceServers: [
        { urls: 'stun:stun.relay.metered.ca:80' },
        {
          urls: 'turn:global.relay.metered.ca:80',
          username: '7f0ce9572c8f9fa9cbf8108f',
          credential: 'gfqrmv82FZTG4zTu',
        },
        {
          urls: 'turn:global.relay.metered.ca:80?transport=tcp',
          username: '7f0ce9572c8f9fa9cbf8108f',
          credential: 'gfqrmv82FZTG4zTu',
        },
        {
          urls: 'turn:global.relay.metered.ca:443',
          username: '7f0ce9572c8f9fa9cbf8108f',
          credential: 'gfqrmv82FZTG4zTu',
        },
        {
          urls: 'turns:global.relay.metered.ca:443?transport=tcp',
          username: '7f0ce9572c8f9fa9cbf8108f',
          credential: 'gfqrmv82FZTG4zTu',
        },
      ],
    },
  };

  return customId ? new Peer(customId, options) : new Peer(options);
}
