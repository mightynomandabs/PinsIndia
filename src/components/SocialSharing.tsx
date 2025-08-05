import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SocialSharingProps {
  onShare: (platform: string) => void;
}

export const SocialSharing = ({ onShare }: SocialSharingProps) => {
  return (
    <Card className="p-4 shadow-soft">
      <h3 className="font-semibold text-foreground mb-3">Social Sharing</h3>
      <div className="space-y-2">
        <Button 
          variant="outline" 
          className="w-full justify-between"
          onClick={() => onShare('whatsapp')}
        >
          <span>Share on WhatsApp</span>
          <span>📱</span>
        </Button>
        <Button 
          variant="outline" 
          className="w-full justify-between"
          onClick={() => onShare('instagram')}
        >
          <span>Share on Instagram</span>
          <span>📸</span>
        </Button>
        <Button 
          variant="outline" 
          className="w-full justify-between"
          onClick={() => onShare('pinterest')}
        >
          <span>Share on Pinterest</span>
          <span>📌</span>
        </Button>
      </div>
    </Card>
  );
}; 