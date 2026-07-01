import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function LegalModal({ isOpen, onClose, title, children }: LegalModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="!w-[96vw] !max-w-[1600px] max-h-[92vh] p-0 bg-white rounded-3xl border-2 border-gray-200 shadow-2xl overflow-hidden">
        <DialogHeader className="px-8 pt-8 pb-6 border-b border-gray-200 bg-gradient-to-br from-primary/5 to-accent/5">
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {title}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[calc(92vh-140px)] px-10 py-8">
          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            {children}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}