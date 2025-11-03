import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Instagram, Mail, Smile } from "lucide-react";

export function AboutDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Smile className="text-primary" />
            About MuseFlow AI
          </DialogTitle>
          <DialogDescription>
            This app was crafted with passion by Jaswant. Connect with me!
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <a
            href="https://www.instagram.com/jaswant_0707"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="w-full justify-start">
              <Instagram className="mr-2 h-4 w-4" />
              @jaswant_0707
            </Button>
          </a>
          <a href="mailto:jaswanty132@gmail.com">
            <Button variant="outline" className="w-full justify-start">
              <Mail className="mr-2 h-4 w-4" />
              jaswanty132@gmail.com
            </Button>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
