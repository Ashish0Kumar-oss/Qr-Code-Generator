import { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { 
  Link as LinkIcon, 
  Type, 
  Phone, 
  MessageSquare, 
  Mail, 
  Wifi, 
  MapPin, 
  CreditCard,
  Download,
  Copy,
  RefreshCcw,
  Check,
  QrCode
} from 'lucide-react';
import { cn } from '../lib/utils';

type QRType = 'url' | 'text' | 'phone' | 'sms' | 'email' | 'wifi' | 'location' | 'vcard';

export default function QRGenerator() {
  const [activeTab, setActiveTab] = useState<QRType>('url');
  const [qrValue, setQrValue] = useState('https://lumalabs.ai');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  
  // Form States
  const [url, setUrl] = useState('https://lumalabs.ai');
  const [text, setText] = useState('');
  const [phone, setPhone] = useState('');
  const [smsPhone, setSmsPhone] = useState('');
  const [smsMsg, setSmsMsg] = useState('');
  const [emailTo, setEmailTo] = useState('');
  const [emailSub, setEmailSub] = useState('');
  const [emailMsg, setEmailMsg] = useState('');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiEnc, setWifiEnc] = useState('WPA');
  
  const [isGenerated, setIsGenerated] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Update qrValue based on active tab and form data
    let val = '';
    switch(activeTab) {
      case 'url': val = url || 'https://lumalabs.ai'; break;
      case 'text': val = text || 'Hello World'; break;
      case 'phone': val = phone ? `tel:${phone}` : 'tel:1234567890'; break;
      case 'sms': val = smsPhone ? `SMSTO:${smsPhone}:${smsMsg}` : 'SMSTO:1234567890:Hello'; break;
      case 'email': val = emailTo ? `MATMSG:TO:${emailTo};SUB:${emailSub};BODY:${emailMsg};;` : 'MATMSG:TO:hello@example.com;;;'; break;
      case 'wifi': val = wifiSsid ? `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiPass};;` : 'WIFI:T:WPA;S:NetworkName;P:Password;;'; break;
      default: val = url || 'https://lumalabs.ai';
    }
    setQrValue(val);
    setIsGenerated(false);
  }, [activeTab, url, text, phone, smsPhone, smsMsg, emailTo, emailSub, emailMsg, wifiSsid, wifiPass, wifiEnc]);

  const generateQR = async () => {
    if (!canvasRef.current) return;
    try {
      await QRCode.toCanvas(canvasRef.current, qrValue, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff'
        },
        errorCorrectionLevel: 'H'
      });
      const dataUrl = await QRCode.toDataURL(qrValue, { width: 1024, margin: 2 });
      setQrDataUrl(dataUrl);
      setIsGenerated(true);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadQR = (format: 'png' | 'jpeg') => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = `qr-code.${format}`;
    link.href = qrDataUrl.replace('image/png', `image/${format}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyImage = async () => {
    if (!canvasRef.current) return;
    try {
      canvasRef.current.toBlob(async (blob) => {
        if (blob) {
          const item = new ClipboardItem({ 'image/png': blob });
          await navigator.clipboard.write([item]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      });
    } catch (err) {
      console.error('Failed to copy image', err);
    }
  };

  const tabs: {id: QRType, label: string, icon: any}[] = [
    { id: 'url', label: 'URL', icon: LinkIcon },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'phone', label: 'Phone', icon: Phone },
    { id: 'sms', label: 'SMS', icon: MessageSquare },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'wifi', label: 'WiFi', icon: Wifi },
  ];

  return (
    <div className="bg-background border border-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col lg:flex-row relative z-10">
      {/* Configuration Panel */}
      <div className="flex-1 p-6 lg:p-12 lg:border-r border-border">
        <div className="flex gap-4 md:gap-6 border-b border-border mb-8 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "pb-2 text-xs uppercase tracking-widest whitespace-nowrap flex items-center gap-2 transition-colors",
                  isActive 
                    ? "border-b-2 border-foreground font-bold text-foreground" 
                    : "text-muted-foreground hover:text-foreground font-semibold"
                )}
              >
                <Icon className="h-3 w-3 hidden md:block" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); generateQR(); }}>
          <div className="space-y-4">
            {activeTab === 'url' && (
            <div>
              <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Website URL</label>
              <input 
                type="url" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com" 
                className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
              />
            </div>
          )}

          {activeTab === 'text' && (
            <div>
              <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Your Text</label>
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter your message here..." 
                rows={4}
                className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
              />
            </div>
          )}

          {activeTab === 'phone' && (
            <div>
              <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Phone Number</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 234 567 8900" 
                className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
              />
            </div>
          )}

          {activeTab === 'sms' && (
            <>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={smsPhone}
                  onChange={(e) => setSmsPhone(e.target.value)}
                  placeholder="+1 234 567 8900" 
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Message</label>
                <textarea 
                  value={smsMsg}
                  onChange={(e) => setSmsMsg(e.target.value)}
                  placeholder="Hello!" 
                  rows={3}
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
            </>
          )}

          {activeTab === 'email' && (
            <>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Email To</label>
                <input 
                  type="email" 
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  placeholder="hello@example.com" 
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Subject</label>
                <input 
                  type="text" 
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  placeholder="Subject line" 
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Message</label>
                <textarea 
                  value={emailMsg}
                  onChange={(e) => setEmailMsg(e.target.value)}
                  placeholder="Your message..." 
                  rows={3}
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
            </>
          )}

          {activeTab === 'wifi' && (
            <>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Network Name (SSID)</label>
                <input 
                  type="text" 
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  placeholder="MyWiFiNetwork" 
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Password</label>
                <input 
                  type="password" 
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  placeholder="SecretPassword" 
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-muted-foreground mb-1">Encryption</label>
                <select 
                  value={wifiEnc}
                  onChange={(e) => setWifiEnc(e.target.value)}
                  className="w-full text-lg p-4 border border-border focus:outline-none focus:ring-2 focus:ring-foreground/5 bg-transparent transition-all"
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None</option>
                </select>
              </div>
            </>
          )}
          </div>

          <div className="mt-8">
            <button 
              type="submit"
              className="w-full bg-foreground text-background py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              Generate QR Code
            </button>
          </div>
        </form>
      </div>

      {/* Preview Panel */}
      <div className="w-full lg:w-[400px] p-8 lg:p-12 bg-secondary flex flex-col items-center justify-center border-t lg:border-t-0 border-border">
        <div className="border border-border p-6 shadow-2xl relative bg-background mb-12 flex items-center justify-center min-h-[300px] min-w-[300px]">
          <canvas ref={canvasRef} className={cn("max-w-full h-auto", !isGenerated && "hidden")} />
          {!isGenerated && (
            <div className="text-center text-muted-foreground flex flex-col items-center gap-4">
              <QrCode className="h-16 w-16 opacity-20" />
              <span className="text-xs uppercase font-bold tracking-widest opacity-50">QR Code Preview</span>
            </div>
          )}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] px-3 py-1 font-bold tracking-tighter uppercase whitespace-nowrap">
            {isGenerated ? 'Live Preview' : 'Preview Area'}
          </div>
        </div>
        
        <div className="w-full space-y-2">
          <button 
            onClick={() => downloadQR('png')}
            disabled={!isGenerated}
            className="w-full bg-foreground text-background py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>
          
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => downloadQR('jpeg')}
              disabled={!isGenerated}
              className="border border-border py-4 text-xs font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-muted-foreground"
            >
              JPG Format
            </button>
            <button 
              onClick={copyImage}
              disabled={!isGenerated}
              className="border border-border py-4 text-xs font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-muted-foreground"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div className="mt-6 flex justify-between w-full text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">
          <span>High Res</span>
          <span>Print Ready</span>
        </div>
      </div>
    </div>
  );
}
