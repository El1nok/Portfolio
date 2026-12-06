import {
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  Check,
  CircleHelp,
  Clock3,
  CreditCard,
  FileText,
  Headphones,
  Inbox,
  Layers3,
  LockKeyhole,
  MessageCircle,
  MoreHorizontal,
  Package,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';

import type { ProjectMockup } from '@/data/projects';

import styles from './project-mockups.module.css';

interface ProjectMockupProps {
  kind: ProjectMockup;
  compact?: boolean;
}

function WindowChrome({ label, tone }: { label: string; tone: 'blue' | 'olive' | 'violet' | 'amber' }) {
  return (
    <div className={styles.windowChrome}>
      <div className={styles.windowDots} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className={`${styles.windowLabel} ${styles[`tone${tone}`]}`}>{label}</span>
      <MoreHorizontal size={14} strokeWidth={1.6} aria-hidden="true" />
    </div>
  );
}

function TelegramShopMockup() {
  return (
    <div className={`${styles.mockup} ${styles.telegram}`}>
      <WindowChrome label="STARS / SHOP" tone="blue" />
      <div className={styles.telegramLayout}>
        <aside className={styles.telegramRail}>
          <div className={styles.telegramMark} aria-hidden="true">
            <Store size={14} />
          </div>
          <div className={styles.railRule} />
          <span className={`${styles.railIcon} ${styles.railIconActive}`} aria-hidden="true">
            <Package size={14} />
          </span>
          <span className={styles.railIcon} aria-hidden="true">
            <CreditCard size={14} />
          </span>
          <span className={styles.railIcon} aria-hidden="true">
            <Users size={14} />
          </span>
          <span className={styles.railIcon} aria-hidden="true">
            <Settings2 size={14} />
          </span>
          <span className={styles.railSpacer} />
          <span className={styles.avatar}>W</span>
        </aside>
        <div className={styles.telegramMain}>
          <div className={styles.telegramHeader}>
            <div>
              <span className={styles.miniOverline}>DIGITAL GOODS</span>
              <strong>Good morning, Alex</strong>
            </div>
            <div className={styles.telegramHeaderMeta}>
              <span className={styles.liveDot} />
              <span>BOT ONLINE</span>
            </div>
          </div>
          <div className={styles.shopStats}>
            <div className={styles.shopStat}>
              <span>ORDERS / 24H</span>
              <strong>18</strong>
            </div>
            <div className={styles.shopStat}>
              <span>STARS BALANCE</span>
              <strong>1,240</strong>
            </div>
            <div className={`${styles.shopStat} ${styles.shopStatAccent}`}>
              <span>DELIVERY QUEUE</span>
              <strong>
                03 <em>pending</em>
              </strong>
            </div>
          </div>
          <div className={styles.shopSectionHead}>
            <span>CATALOGUE</span>
            <span className={styles.smallAction}>
              <Search size={11} /> Search
            </span>
          </div>
          <div className={styles.productGrid}>
            <div className={`${styles.productCard} ${styles.productCardBlue}`}>
              <div className={styles.productArt}>
                <span className={styles.productBadge}>PDF</span>
                <FileText size={23} strokeWidth={1.35} />
              </div>
              <div className={styles.productCopy}>
                <strong>Field Notes</strong>
                <span>
                  49 <b>★</b>
                </span>
              </div>
            </div>
            <div className={`${styles.productCard} ${styles.productCardInk}`}>
              <div className={styles.productArt}>
                <span className={styles.productBadge}>ZIP</span>
                <Layers3 size={23} strokeWidth={1.35} />
              </div>
              <div className={styles.productCopy}>
                <strong>Starter Kit</strong>
                <span>
                  120 <b>★</b>
                </span>
              </div>
            </div>
            <div className={`${styles.productCard} ${styles.productCardLilac}`}>
              <div className={styles.productArt}>
                <span className={styles.productBadge}>ACCESS</span>
                <LockKeyhole size={23} strokeWidth={1.35} />
              </div>
              <div className={styles.productCopy}>
                <strong>Private Room</strong>
                <span>
                  240 <b>★</b>
                </span>
              </div>
            </div>
          </div>
          <div className={styles.orderStrip}>
            <div className={styles.orderIcon}>
              <Check size={12} />
            </div>
            <div>
              <strong>Order #00481 delivered</strong>
              <span>Payment confirmed · 2 min ago</span>
            </div>
            <span className={styles.orderStars}>+120 ★</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskRadarMockup() {
  return (
    <div className={`${styles.mockup} ${styles.risk}`}>
      <WindowChrome label="RISK / RADAR" tone="olive" />
      <div className={styles.riskLayout}>
        <aside className={styles.riskSidebar}>
          <div className={styles.riskBrand}>
            <span className={styles.riskBrandMark}>
              <BarChart3 size={13} />
            </span>
            <span>risk radar</span>
          </div>
          <span className={styles.riskSideLabel}>WATCHLIST</span>
          <div className={`${styles.watchItem} ${styles.watchItemActive}`}>
            <span className={styles.watchDot} />
            <span>MOEX / SBER</span>
            <b>-1.8%</b>
          </div>
          <div className={styles.watchItem}>
            <span className={styles.watchDot} />
            <span>MOEX / YNDX</span>
            <b>+0.4%</b>
          </div>
          <div className={styles.watchItem}>
            <span className={styles.watchDot} />
            <span>MOEX / LKOH</span>
            <b>-0.6%</b>
          </div>
          <span className={styles.riskSideLabel}>SIGNALS</span>
          <div className={styles.signalLine}>
            <span>Macro pressure</span>
            <i style={{ width: '74%' }} />
          </div>
          <div className={styles.signalLine}>
            <span>Volatility</span>
            <i style={{ width: '48%' }} />
          </div>
          <div className={styles.signalLine}>
            <span>News sentiment</span>
            <i style={{ width: '61%' }} />
          </div>
          <div className={styles.riskSidebarFoot}>
            <CircleHelp size={12} />
            <span>Methodology</span>
          </div>
        </aside>
        <div className={styles.riskMain}>
          <div className={styles.riskTopline}>
            <div>
              <span className={styles.miniOverline}>DEMO / 5D HORIZON</span>
              <strong>
                Sberbank <span>· SBER</span>
              </strong>
            </div>
            <span className={styles.demoPill}>ILLUSTRATIVE DATA</span>
          </div>
          <div className={styles.riskScoreRow}>
            <div className={styles.riskScore}>
              <span>RISK INDEX</span>
              <strong>68</strong>
              <small>/ 100 · elevated</small>
            </div>
            <div className={styles.riskChange}>
              <span>5D VIEW</span>
              <strong>-4.2%</strong>
              <small>scenario only</small>
            </div>
          </div>
          <div className={styles.chartPanel}>
            <div className={styles.chartPanelHead}>
              <span>PRICE / SIGNAL OVERLAY</span>
              <span className={styles.chartLegend}>
                <i /> price <i /> signal
              </span>
            </div>
            <svg
              className={styles.riskChart}
              viewBox="0 0 540 150"
              role="img"
              aria-label="Illustrative downward price and risk signal chart"
            >
              <defs>
                <linearGradient id="riskFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#b6c66b" stopOpacity="0.24" />
                  <stop offset="1" stopColor="#b6c66b" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className={styles.chartGrid}>
                <path d="M0 25H540M0 65H540M0 105H540M0 145H540" />
                <path d="M90 0V150M180 0V150M270 0V150M360 0V150M450 0V150" />
              </g>
              <path
                className={styles.chartArea}
                d="M0 45 C36 51 46 28 82 40 S127 53 158 45 S201 58 236 69 S270 61 305 84 S347 72 377 93 S412 85 445 106 S489 92 540 122 L540 150 L0 150Z"
              />
              <path
                className={styles.chartPrice}
                d="M0 45 C36 51 46 28 82 40 S127 53 158 45 S201 58 236 69 S270 61 305 84 S347 72 377 93 S412 85 445 106 S489 92 540 122"
              />
              <path
                className={styles.chartSignal}
                d="M0 87 C41 78 66 91 103 80 S167 75 205 91 S268 83 302 103 S360 97 405 112 S472 105 540 130"
              />
              <circle cx="445" cy="106" r="3.5" className={styles.chartPoint} />
            </svg>
            <div className={styles.chartAxis}>
              <span>09:30</span>
              <span>11:00</span>
              <span>13:00</span>
              <span>15:40</span>
            </div>
          </div>
          <div className={styles.factorRow}>
            <div>
              <span>MACRO</span>
              <strong>High</strong>
              <i style={{ width: '81%' }} />
            </div>
            <div>
              <span>NEWS</span>
              <strong>Medium</strong>
              <i style={{ width: '56%' }} />
            </div>
            <div>
              <span>VOLUME</span>
              <strong>Low</strong>
              <i style={{ width: '32%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingBotMockup() {
  return (
    <div className={`${styles.mockup} ${styles.booking}`}>
      <WindowChrome label="BOOKING / BOT" tone="violet" />
      <div className={styles.bookingCanvas}>
        <div className={styles.phoneShell}>
          <div className={styles.phoneNotch} />
          <div className={styles.phoneHead}>
            <span className={styles.botAvatar}>
              <Bot size={14} />
            </span>
            <div>
              <strong>Linea studio</strong>
              <span>online now</span>
            </div>
            <MoreHorizontal size={14} />
          </div>
          <div className={styles.chatDate}>TODAY, 12 JUNE</div>
          <div className={`${styles.chatBubble} ${styles.chatBubbleBot}`}>
            Hi, Mira. What would you like to book?
          </div>
          <div className={`${styles.chatBubble} ${styles.chatBubbleUser}`}>A haircut, please</div>
          <div className={`${styles.chatBubble} ${styles.chatBubbleBot}`}>
            <span>Pick a specialist</span>
            <div className={styles.specialistChoice}>
              <span className={styles.choiceAvatar}>A</span>
              <strong>Anna Volkova</strong>
              <span>›</span>
            </div>
            <div className={styles.specialistChoice}>
              <span className={`${styles.choiceAvatar} ${styles.choiceAvatarMuted}`}>K</span>
              <strong>Kate M.</strong>
              <span>›</span>
            </div>
          </div>
          <div className={styles.chatComposer}>
            <span>Write a message</span>
            <span className={styles.sendDot}>↑</span>
          </div>
        </div>
        <div className={styles.bookingAside}>
          <div className={styles.bookingAsideHead}>
            <span>APPOINTMENT</span>
            <span className={styles.confirmedTag}>
              <Check size={10} /> confirmed
            </span>
          </div>
          <div className={styles.bookingService}>
            <span className={styles.serviceIcon}>
              <CalendarDays size={15} />
            </span>
            <div>
              <strong>Haircut / Anna</strong>
              <span>Linea studio · Sokol</span>
            </div>
          </div>
          <div className={styles.bookingTime}>
            <Clock3 size={14} />
            <strong>18:30</strong>
            <span>12 Jun, Thu</span>
          </div>
          <div className={styles.bookingDivider} />
          <div className={styles.bookingReminder}>
            <Bell size={13} />
            <span>
              Reminder scheduled
              <br />
              <b>2 hours before</b>
            </span>
          </div>
          <div className={styles.bookingCode}># LINEA-1842</div>
        </div>
      </div>
    </div>
  );
}

function AiSupportMockup() {
  return (
    <div className={`${styles.mockup} ${styles.support}`}>
      <WindowChrome label="SUPPORT / COPILOT" tone="violet" />
      <div className={styles.supportLayout}>
        <aside className={styles.supportRail}>
          <span className={styles.supportBrand}>
            <Sparkles size={14} />
          </span>
          <span className={`${styles.supportNavIcon} ${styles.supportNavIconActive}`}>
            <Inbox size={14} />
          </span>
          <span className={styles.supportNavIcon}>
            <MessageCircle size={14} />
          </span>
          <span className={styles.supportNavIcon}>
            <FileText size={14} />
          </span>
          <span className={styles.supportNavIcon}>
            <Settings2 size={14} />
          </span>
        </aside>
        <div className={styles.ticketList}>
          <div className={styles.ticketListHead}>
            <strong>Inbox</strong>
            <span>12 open</span>
          </div>
          <div className={styles.ticketSearch}>
            <Search size={12} />
            <span>Search conversations</span>
          </div>
          <div className={`${styles.ticket} ${styles.ticketActive}`}>
            <span className={styles.ticketUnread} />
            <div>
              <strong>Refund for order #812</strong>
              <span>Can you help me with...</span>
            </div>
            <b>now</b>
          </div>
          <div className={styles.ticket}>
            <span className={styles.ticketUnread} />
            <div>
              <strong>Where is my access?</strong>
              <span>It still says pending</span>
            </div>
            <b>4m</b>
          </div>
          <div className={styles.ticket}>
            <span className={`${styles.ticketUnread} ${styles.ticketUnreadIdle}`} />
            <div>
              <strong>Invoice question</strong>
              <span>Thanks, got it</span>
            </div>
            <b>21m</b>
          </div>
          <div className={styles.ticket}>
            <span className={`${styles.ticketUnread} ${styles.ticketUnreadIdle}`} />
            <div>
              <strong>Change my email</strong>
              <span>New request</span>
            </div>
            <b>1h</b>
          </div>
        </div>
        <div className={styles.conversation}>
          <div className={styles.conversationHead}>
            <div>
              <strong>Refund for order #812</strong>
              <span>Customer · Telegram</span>
            </div>
            <span className={styles.priorityTag}>PRIORITY / LOW</span>
          </div>
          <div className={styles.conversationBody}>
            <div className={`${styles.message} ${styles.messageCustomer}`}>
              <span className={styles.messageAvatar}>M</span>
              <div>
                <span>maria_klim</span>
                <p>Hi! I was charged twice for the same file. Could you check?</p>
                <small>10:42</small>
              </div>
            </div>
            <div className={styles.aiSuggestion}>
              <div className={styles.aiSuggestionHead}>
                <Sparkles size={12} />
                <span>AI DRAFT · 92% CONFIDENCE</span>
              </div>
              <p>I’ll check the payment history and get back to you shortly.</p>
              <div className={styles.suggestionActions}>
                <span>Use draft</span>
                <span>Edit</span>
              </div>
            </div>
            <div className={`${styles.message} ${styles.messageAgent}`}>
              <span className={`${styles.messageAvatar} ${styles.messageAvatarAgent}`}>W</span>
              <div>
                <span>you</span>
                <p>Thanks for the details — I’m checking this now.</p>
                <small>10:44</small>
              </div>
            </div>
          </div>
          <div className={styles.replyBox}>
            <span>Reply to customer...</span>
            <span className={styles.replyIcon}>
              <Headphones size={13} />
            </span>
          </div>
        </div>
        <aside className={styles.contextPanel}>
          <span className={styles.contextLabel}>CUSTOMER CONTEXT</span>
          <div className={styles.contextProfile}>
            <span className={styles.contextAvatar}>M</span>
            <div>
              <strong>Maria Klimova</strong>
              <span>since Mar 2025</span>
            </div>
          </div>
          <div className={styles.contextBlock}>
            <span>INTENT</span>
            <strong>Payment issue</strong>
            <i className={styles.intentBar} />
          </div>
          <div className={styles.contextBlock}>
            <span>RELATED ORDERS</span>
            <strong>#812 · 49 ★</strong>
            <strong>#791 · 120 ★</strong>
          </div>
          <div className={styles.contextBlock}>
            <span>KNOWLEDGE HITS</span>
            <strong>Refund policy</strong>
            <strong>Payment status</strong>
          </div>
          <div className={styles.handoff}>
            <ShieldCheck size={13} />
            <span>No escalation needed</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SubmanagerMockup() {
  return (
    <div className={`${styles.mockup} ${styles.submanager}`}>
      <WindowChrome label="SUBMANAGER / ACCESS" tone="amber" />
      <div className={styles.subLayout}>
        <aside className={styles.subSidebar}>
          <div className={styles.subBrand}>
            <span className={styles.subBrandMark}>S</span>
            <strong>submanager</strong>
          </div>
          <span className={`${styles.subNavItem} ${styles.subNavItemActive}`}>
            <Users size={13} /> Members <b>128</b>
          </span>
          <span className={styles.subNavItem}>
            <RefreshCw size={13} /> Renewals
          </span>
          <span className={styles.subNavItem}>
            <CreditCard size={13} /> Payments
          </span>
          <span className={styles.subNavItem}>
            <Settings2 size={13} /> Settings
          </span>
          <span className={styles.subSidebarFoot}>
            <LockKeyhole size={12} /> private content
          </span>
        </aside>
        <div className={styles.subMain}>
          <div className={styles.subHeader}>
            <div>
              <span className={styles.miniOverline}>MEMBERS / OVERVIEW</span>
              <strong>Access control</strong>
            </div>
            <span className={styles.subDate}>
              <CalendarDays size={12} /> June 2025
            </span>
          </div>
          <div className={styles.subKpis}>
            <div>
              <span>ACTIVE</span>
              <strong>106</strong>
              <small>+8 this month</small>
            </div>
            <div>
              <span>EXPIRING SOON</span>
              <strong>14</strong>
              <small>next 7 days</small>
            </div>
            <div>
              <span>MRR / DEMO</span>
              <strong>18.4k</strong>
              <small>illustrative ★</small>
            </div>
          </div>
          <div className={styles.memberPanel}>
            <div className={styles.memberPanelHead}>
              <span>RECENT MEMBERS</span>
              <span className={styles.memberFilter}>
                All status <span>⌄</span>
              </span>
            </div>
            <div className={styles.memberRow}>
              <span className={styles.memberAvatar}>E</span>
              <div>
                <strong>Elena S.</strong>
                <span>@elena_s</span>
              </div>
              <span className={styles.memberPlan}>PRO / 30D</span>
              <span className={styles.memberExpiry}>24 Jun</span>
              <span className={`${styles.statusDot} ${styles.statusDotGreen}`} />
            </div>
            <div className={styles.memberRow}>
              <span className={`${styles.memberAvatar} ${styles.memberAvatarBlue}`}>D</span>
              <div>
                <strong>Dmitry K.</strong>
                <span>@dmitryk</span>
              </div>
              <span className={styles.memberPlan}>BASIC / 7D</span>
              <span className={styles.memberExpiry}>18 Jun</span>
              <span className={`${styles.statusDot} ${styles.statusDotAmber}`} />
            </div>
            <div className={styles.memberRow}>
              <span className={`${styles.memberAvatar} ${styles.memberAvatarPink}`}>N</span>
              <div>
                <strong>Nika R.</strong>
                <span>@nika_read</span>
              </div>
              <span className={styles.memberPlan}>PRO / 30D</span>
              <span className={styles.memberExpiry}>04 Jul</span>
              <span className={`${styles.statusDot} ${styles.statusDotGreen}`} />
            </div>
          </div>
          <div className={styles.subBottomRow}>
            <div className={styles.renewalPanel}>
              <div className={styles.memberPanelHead}>
                <span>RENEWAL FLOW</span>
                <MoreHorizontal size={13} />
              </div>
              <div className={styles.renewalBar}>
                <i style={{ width: '68%' }} />
              </div>
              <div className={styles.renewalLegend}>
                <span>
                  <i className={styles.legendGreen} /> auto-renew
                </span>
                <span>
                  <i className={styles.legendAmber} /> needs review
                </span>
              </div>
            </div>
            <div className={styles.telegramChannel}>
              <span className={styles.channelIcon}>
                <MessageCircle size={15} />
              </span>
              <div>
                <span>CONNECTED CHANNEL</span>
                <strong>WHISSPER / private</strong>
              </div>
              <span className={styles.connectedDot} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMockup({ kind, compact = false }: ProjectMockupProps) {
  const content = (() => {
    switch (kind) {
      case 'telegram-shop':
        return <TelegramShopMockup />;
      case 'risk-radar':
        return <RiskRadarMockup />;
      case 'booking-bot':
        return <BookingBotMockup />;
      case 'ai-support':
        return <AiSupportMockup />;
      case 'submanager':
        return <SubmanagerMockup />;
    }
  })();

  return (
    <div className={compact ? styles.compact : undefined}>
      {content}
      <span className={styles.mockupCaption}>CONCEPTUAL MOCKUP · UI FIGURES ILLUSTRATIVE</span>
    </div>
  );
}
