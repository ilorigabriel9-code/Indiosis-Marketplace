import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAtlas } from '../../context/AtlasContext';
import { formatNaira } from '../../utils/currency';
import { HeroVectorScene } from '../common/HeroVectorScene';
import { MarketplaceTrade, MarketplaceTradeStatus } from '../../types/symbiosisRegistry';
import {
  fetchTradesForUser,
  getLocalTradesForUser,
  updateMarketplaceTradeStatus,
  appendTradeMessage,
} from '../../services/marketplaceService';
import {
  Send,
  CheckCircle2,
  XCircle,
  MessageSquare,
  ArrowRight,
  Package,
} from 'lucide-react';

export const TradesView: React.FC = () => {
  const { isAuthenticated, profile, openAuthModal } = useAuth();
  const { setActiveView } = useAtlas();

  const [trades, setTrades] = useState<MarketplaceTrade[]>([]);
  const [selectedTradeId, setSelectedTradeId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const activeUid = profile?.uid;

  useEffect(() => {
    if (!isAuthenticated || !activeUid) {
      setTrades([]);
      return;
    }

    let cancelled = false;
    setTrades(getLocalTradesForUser(activeUid));
    setLoading(true);
    fetchTradesForUser(activeUid)
      .then((list) => {
        if (!cancelled) {
          setTrades(list);
          if (list.length > 0 && !selectedTradeId) {
            setSelectedTradeId(list[0].id);
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, activeUid]);

  const activeTrade = trades.find((t) => t.id === selectedTradeId) || trades[0] || null;

  if (!isAuthenticated || !profile) {
    return (
      <div className="space-y-5">
        <HeroVectorScene
          variant="trades"
          title="Track Every Trade & Offer"
          description="Log in to send trade offers, negotiate with buyers and sellers, and follow shipments across every verified milestone."
        />
        <div className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#525953] dark:text-[#9CA39D]">
            Sign in to view your incoming offers and active deals.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openAuthModal('signin')}
              className="px-6 py-2.5 rounded-full bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] text-xs font-semibold hover:opacity-90 whitespace-nowrap shrink-0"
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveView('marketplace')}
              className="px-6 py-2.5 rounded-full border border-[#080808]/[0.14] dark:border-white/[0.14] text-xs font-semibold text-[#080808] dark:text-white whitespace-nowrap shrink-0"
            >
              Browse Marketplace
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (tradeId: string, nextStatus: MarketplaceTradeStatus) => {
    const updated = await updateMarketplaceTradeStatus(tradeId, nextStatus);
    if (updated) {
      setTrades((prev) => prev.map((t) => (t.id === tradeId ? updated : t)));
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !activeTrade) return;
    setSending(true);
    const senderLabel = profile.hasBusinessProfile && profile.orgName ? profile.orgName : profile.displayName;
    const newMsg = await appendTradeMessage(activeTrade.id, profile.uid, senderLabel, replyText);
    if (newMsg) {
      setTrades((prev) =>
        prev.map((t) =>
          t.id === activeTrade.id
            ? { ...t, messages: [...t.messages, newMsg], updatedAt: newMsg.createdAt }
            : t
        )
      );
      setReplyText('');
    }
    setSending(false);
  };

  const statusLabel = (s: MarketplaceTradeStatus) => {
    switch (s) {
      case 'pending':
        return { text: 'Pending Offer', cls: 'text-[#8A6D00] dark:text-[#F4CE14]' };
      case 'accepted':
        return { text: 'Accepted', cls: 'text-[#387F39] dark:text-[#A2CA71]' };
      case 'completed':
        return { text: 'Completed', cls: 'text-[#387F39] dark:text-[#A2CA71]' };
      case 'declined':
        return { text: 'Declined', cls: 'text-rose-700 dark:text-rose-400' };
      case 'cancelled':
        return { text: 'Cancelled', cls: 'text-[#525953] dark:text-[#9CA39D]' };
    }
  };

  return (
    <div className="space-y-6">
      <HeroVectorScene
        variant="trades"
        title="My Trades & Offers"
        description="Review incoming offers on your listings, negotiate terms, and confirm completed resource exchanges."
      />

      <div className="flex items-center justify-between gap-4">
        <div className="text-xs font-medium text-[#525953] dark:text-[#9CA39D]">
          Active & Historical Trades ({trades.length})
        </div>
        <button
          onClick={() => setActiveView('marketplace')}
          className="px-5 py-2 rounded-full bg-[#F4CE14] text-[#080808] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:brightness-95"
        >
          <Package className="w-3.5 h-3.5" />
          <span>Browse Marketplace</span>
        </button>
      </div>

      {trades.length === 0 && !loading ? (
        <div className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-12 text-center space-y-3">
          <MessageSquare className="w-8 h-8 mx-auto text-[#868D87]" />
          <h2 className="font-display text-lg font-semibold text-[#080808] dark:text-white">
            No active trades yet
          </h2>
          <p className="text-xs text-[#525953] dark:text-[#9CA39D] max-w-md mx-auto">
            Browse supply or demand listings in the marketplace and submit an offer to start trading.
          </p>
          <button
            onClick={() => setActiveView('marketplace')}
            className="px-5 py-2.5 rounded-full bg-[#A2CA71] text-[#080808] text-xs font-semibold inline-flex items-center gap-1.5 mt-2"
          >
            <span>Enter Marketplace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 bg-white dark:bg-[#121412] border border-[#080808]/[0.08] dark:border-white/[0.1] rounded-3xl overflow-hidden min-h-[480px]">
          {/* Trade List */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#080808]/[0.08] dark:border-white/[0.1] p-4 space-y-2">
            <div className="text-xs font-medium text-[#525953] dark:text-[#9CA39D] px-2 py-1">
              Trades ({trades.length})
            </div>
            {trades.map((t) => {
              const isBuyer = t.buyerUid === profile.uid;
              const partnerName = isBuyer ? t.sellerName : t.buyerName;
              const st = statusLabel(t.status);

              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTradeId(t.id)}
                  className={`w-full text-left p-3.5 rounded-2xl transition-colors ${
                    activeTrade?.id === t.id
                      ? 'bg-[#A2CA71]/25 dark:bg-[#A2CA71]/15'
                      : 'bg-[#EEF1EC]/60 dark:bg-[#1B1F1B]/60 hover:bg-[#EEF1EC] dark:hover:bg-[#1B1F1B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium text-[#525953] dark:text-[#9CA39D]">
                      {isBuyer ? 'Buying' : 'Selling'}
                    </span>
                    <span className={`font-semibold ${st.cls}`}>{st.text}</span>
                  </div>
                  <div className="font-display font-semibold text-sm text-[#080808] dark:text-white mt-1 truncate">
                    {t.materialName}
                  </div>
                  <div className="text-xs text-[#525953] dark:text-[#9CA39D] mt-0.5 truncate">
                    With {partnerName} · <span className="tabular-nums">{t.quantity} {t.unit}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Trade Detail & Chat */}
          {activeTrade ? (
            <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#080808]/[0.08] dark:border-white/[0.1]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#525953] dark:text-[#9CA39D]">
                      <span>{activeTrade.buyerUid === profile.uid ? 'Buying from' : 'Selling to'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#080808] dark:text-white">
                        {activeTrade.buyerUid === profile.uid ? activeTrade.sellerName : activeTrade.buyerName}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#080808] dark:text-white mt-1">
                      {activeTrade.materialName}
                    </h2>
                  </div>

                  {/* Trade Status Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    {activeTrade.status === 'pending' && activeTrade.initiatorUid !== profile.uid && (
                      <>
                        <button
                          onClick={() => handleStatusChange(activeTrade.id, 'accepted')}
                          className="px-4 py-2 rounded-full bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Accept Trade</span>
                        </button>
                        <button
                          onClick={() => handleStatusChange(activeTrade.id, 'declined')}
                          className="px-4 py-2 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      </>
                    )}

                    {activeTrade.status === 'pending' && activeTrade.initiatorUid === profile.uid && (
                      <button
                        onClick={() => handleStatusChange(activeTrade.id, 'cancelled')}
                        className="px-4 py-2 rounded-full border border-[#080808]/[0.14] dark:border-white/[0.14] text-xs font-medium text-[#525953] dark:text-[#9CA39D] hover:text-rose-600 whitespace-nowrap shrink-0"
                      >
                        Cancel Offer
                      </button>
                    )}

                    {activeTrade.status === 'accepted' && (
                      <button
                        onClick={() => handleStatusChange(activeTrade.id, 'completed')}
                        className="px-4 py-2 rounded-full bg-[#A2CA71] text-[#080808] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Completed</span>
                      </button>
                    )}

                    {activeTrade.status !== 'pending' && activeTrade.status !== 'accepted' && (
                      <span className={`text-xs font-semibold ${statusLabel(activeTrade.status).cls}`}>
                        {statusLabel(activeTrade.status).text}
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Terms */}
                <div className="grid grid-cols-3 gap-3 bg-[#EEF1EC] dark:bg-[#1B1F1B] p-4 rounded-2xl text-xs">
                  <div>
                    <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">Quantity</span>
                    <span className="font-mono font-semibold text-[#080808] dark:text-white tabular-nums">
                      {activeTrade.quantity.toLocaleString()} {activeTrade.unit}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">Offered Rate</span>
                    <span className="font-mono font-semibold text-[#387F39] dark:text-[#A2CA71] tabular-nums">
                      {activeTrade.offeredPricePerUnit > 0
                        ? `${formatNaira(activeTrade.offeredPricePerUnit)} / unit`
                        : 'Negotiable'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">Logistics</span>
                    <span className="font-semibold capitalize text-[#080808] dark:text-white">
                      {activeTrade.logisticsPreference}
                    </span>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {activeTrade.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3.5 rounded-2xl space-y-1 text-xs ${
                        m.senderUid === profile.uid
                          ? 'bg-[#A2CA71]/25 dark:bg-[#A2CA71]/15 ml-6'
                          : 'bg-[#EEF1EC] dark:bg-[#1B1F1B] mr-6'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-semibold text-[#080808] dark:text-[#A2CA71]">
                          {m.senderName}
                        </span>
                        <span className="font-mono text-[#525953] dark:text-[#9CA39D] tabular-nums">
                          {new Date(m.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-[#333833] dark:text-[#D1D5D1] leading-relaxed">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleSendMessage}
                className="flex gap-2.5 pt-3 border-t border-[#080808]/[0.08] dark:border-white/[0.1]"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a message about price, pickup, or delivery..."
                  className="flex-1 px-4 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-full text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                />
                <button
                  type="submit"
                  disabled={sending || !replyText.trim()}
                  className="px-5 py-2.5 bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] rounded-full text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="md:col-span-8 p-12 text-center text-xs text-[#525953] dark:text-[#9CA39D]">
              Select a trade to view details and messages.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
