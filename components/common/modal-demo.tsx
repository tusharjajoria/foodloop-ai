"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function ReserveDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg">Reserve Now</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="text-2xl font-bold">Reservation preview</DialogTitle>
        <DialogDescription className="mt-3 text-muted-foreground">
          This milestone uses dummy UI only. In a later phase this action will create a reservation, collect payment, and send pickup instructions.
        </DialogDescription>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary">Keep browsing</Button>
          <Button>Looks good</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
