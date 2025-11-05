import React, { useState, useEffect, useMemo, useRef } from 'react';
import ShopDropdown from './ShopDropdown';
import SupportTicketSidebar from './SupportTicketSidebar';
import SupportTicketChat from './SupportTicketChat';
import { Box, Typography, Divider, Snackbar, Alert } from '@mui/material';

const SupportChatPanel = ({ shopId: initialShopId }) => {
  const [selectedShopId, setSelectedShopId] = useState(initialShopId || '');
  const [tickets, setTickets] = useState([]);
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [showAutoSelectNotification, setShowAutoSelectNotification] = useState(false);
  
  // New notification states
  const [newMessageNotification, setNewMessageNotification] = useState(null);
  const [lastMessageCount, setLastMessageCount] = useState({});
  const pollingInterval = useRef(null);

  // Auto-load tickets if initial shopId is provided
  useEffect(() => {
    if (initialShopId && !selectedShopId) {
      setSelectedShopId(initialShopId);
    }
  }, [initialShopId, selectedShopId]);

  // Auto-select first shop when no shop is selected and no initialShopId
  useEffect(() => {
    if (!initialShopId && !selectedShopId) {
      console.log('No shop selected, fetching available shops...');
      fetch('/api/support/tickets')
        .then(res => res.json())
        .then(data => {
          const shopsList = data.shopIds || [];
          console.log('Available shops for auto-selection:', shopsList);
          if (shopsList.length > 0) {
            console.log('Auto-selecting first available shop:', shopsList[0]);
            setSelectedShopId(shopsList[0]);
          }
        })
        .catch(error => {
          console.error('Error fetching shops for auto-selection:', error);
        });
    }
  }, [initialShopId, selectedShopId]);

  // Fetch tickets when shop changes
  useEffect(() => {
    if (!selectedShopId) {
      console.log('No shop selected, skipping ticket fetch');
      return;
    }
    
    console.log('Fetching tickets for shop:', selectedShopId);
    setLoadingTickets(true);
    setSelectedTicketId(null);
    setTickets([]);
    
    fetch(`/api/support/tickets?shopId=${selectedShopId}`)
      .then(res => res.json())
      .then(data => {
        console.log('Tickets API response:', data);
        const ticketsList = data.tickets || [];
        console.log('Processed tickets list:', ticketsList);
        
        setTickets(ticketsList);
        setLoadingTickets(false);
        
        // Auto-select first ticket if available
        if (ticketsList.length > 0) {
          // Use ticketId field which matches the SupportTicketSidebar expectation
          const firstTicketId = ticketsList[0].ticketId || ticketsList[0].id;
          console.log('Auto-selecting first ticket with ID:', firstTicketId);
          setSelectedTicketId(firstTicketId);
          setShowAutoSelectNotification(true);

          // Initialize message counts for new message detection
          const initialCounts = {};
          ticketsList.forEach(ticket => {
            initialCounts[ticket.ticketId] = 0; // Will be updated by polling
          });
          setLastMessageCount(initialCounts);
        } else {
          console.log('No tickets found for shop:', selectedShopId);
        }
      })
      .catch(error => {
        console.error('Error fetching tickets:', error);
        setLoadingTickets(false);
        setTickets([]);
      });
  }, [selectedShopId]);

  // Fetch messages when ticket changes
  useEffect(() => {
    if (!selectedTicketId) {
      setMessages([]);
      return;
    }
    setLoadingMessages(true);
    fetch(`/api/support/messages?ticketId=${selectedTicketId}`)
      .then(res => res.json())
      .then(data => {
        setMessages(data.messages || []);
        setLoadingMessages(false);
      });
  }, [selectedTicketId]);

  // Polling effect for new messages
  useEffect(() => {
    if (!selectedShopId || tickets.length === 0) return;

    // Start polling every 20 minutes for new messages
    pollingInterval.current = setInterval(() => {
      checkForNewMessages();
    }, 1200000); // 20 minutes = 20 * 60 * 1000 milliseconds

    // Initial check after a short delay
    const initialCheck = setTimeout(() => {
      checkForNewMessages();
    }, 2000);

    // Cleanup on unmount or when dependencies change
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
      clearTimeout(initialCheck);
    };
  }, [selectedShopId, tickets]);

  // Function to check for new messages across all tickets
  const checkForNewMessages = async () => {
    if (!selectedShopId || tickets.length === 0) return;

    try {
      for (const ticket of tickets) {
        const response = await fetch(`/api/support/messages?ticketId=${ticket.ticketId}`);
        const data = await response.json();
        const currentMessages = data.messages || [];
        const currentCount = currentMessages.length;
        const lastCount = lastMessageCount[ticket.ticketId] || 0;

        // Check if there are new messages
        if (lastCount > 0 && currentCount > lastCount) {
          const newMessages = currentMessages.slice(lastCount);
          const clientMessages = newMessages.filter(msg => msg.senderType !== 'agent');
          
          if (clientMessages.length > 0) {
            // Show notification for new client messages
            const latestMessage = clientMessages[clientMessages.length - 1];
            setNewMessageNotification({
              ticketId: ticket.ticketId,
              ticketSubject: ticket.subject,
              messageContent: latestMessage.content,
              timestamp: new Date(),
            });

            // Update unread count in tickets
            setTickets(prevTickets => 
              prevTickets.map(t => 
                t.ticketId === ticket.ticketId 
                  ? { ...t, unreadCount: (t.unreadCount || 0) + clientMessages.length }
                  : t
              )
            );

            // Play notification sound (optional)
            try {
              // Create a simple notification sound
              const audioContext = new (window.AudioContext || window.webkitAudioContext)();
              const oscillator = audioContext.createOscillator();
              const gainNode = audioContext.createGain();
              
              oscillator.connect(gainNode);
              gainNode.connect(audioContext.destination);
              
              oscillator.frequency.value = 800;
              oscillator.type = 'sine';
              gainNode.gain.value = 0.1;
              
              oscillator.start();
              setTimeout(() => oscillator.stop(), 200);
            } catch (e) {
              console.log('Audio notification not supported');
            }
          }
        }

        // Update message count tracking
        setLastMessageCount(prev => ({
          ...prev,
          [ticket.ticketId]: currentCount
        }));
      }
    } catch (error) {
      console.error('Error checking for new messages:', error);
    }
  };

  // Handler for sending a message
  const handleSendMessage = async (content) => {
    if (!selectedTicketId || !content) return;
    await fetch('/api/support/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ticketId: selectedTicketId,
        message: {
          content,
          senderType: 'agent',
          read: false,
        },
      }),
    });
    // Refresh messages
    fetch(`/api/support/messages?ticketId=${selectedTicketId}`)
      .then(res => res.json())
      .then(data => setMessages(data.messages || []));
  };

  return (
    <Box sx={{ display: 'flex', height: '70vh', border: '1px solid #eee', borderRadius: 3, overflow: 'hidden', bgcolor: 'background.paper' }}>
      <Box sx={{ width: 320, borderRight: '1px solid #eee', bgcolor: 'grey.50', display: 'flex', flexDirection: 'column' }}>
        {!initialShopId && (
          <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>Select Shop</Typography>
            <ShopDropdown 
              selectedShopId={selectedShopId} 
              onSelectShop={setSelectedShopId} 
            />
          </Box>
        )}
        <SupportTicketSidebar 
          tickets={tickets} 
          selectedTicketId={selectedTicketId} 
          onSelectTicket={setSelectedTicketId} 
          loading={loadingTickets}
        />
      </Box>
      <Divider orientation="vertical" flexItem />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {selectedTicketId ? (
          <SupportTicketChat 
            ticket={{ ...tickets.find(t => t.ticketId === selectedTicketId || t.id === selectedTicketId), messages }}
            shop={{ shopId: selectedShopId }}
            onSendMessage={handleSendMessage} 
            loading={loadingMessages}
          />
        ) : (
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'text.secondary' }}>
            {selectedShopId ? 'Select a ticket to view messages' : 'Select a shop to view tickets'}
          </Box>
        )}
      </Box>

      {/* Auto-select notification */}
      <Snackbar
        open={showAutoSelectNotification}
        autoHideDuration={3000}
        onClose={() => setShowAutoSelectNotification(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setShowAutoSelectNotification(false)} 
          severity="info" 
          sx={{ width: '100%' }}
        >
          First ticket auto-selected
        </Alert>
      </Snackbar>

      {/* New message notification */}
      <Snackbar
        open={!!newMessageNotification}
        autoHideDuration={6000}
        onClose={() => setNewMessageNotification(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setNewMessageNotification(null)} 
          severity="warning" 
          sx={{ 
            width: '100%',
            maxWidth: 400,
            cursor: 'pointer'
          }}
          onClick={() => {
            // Switch to the ticket with new message
            if (newMessageNotification?.ticketId) {
              setSelectedTicketId(newMessageNotification.ticketId);
            }
            setNewMessageNotification(null);
          }}
        >
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              New message in "{newMessageNotification?.ticketSubject}"
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
              {newMessageNotification?.messageContent?.substring(0, 80)}
              {newMessageNotification?.messageContent?.length > 80 ? '...' : ''}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.75rem' }}>
              Click to view message
            </Typography>
          </Box>
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SupportChatPanel; 