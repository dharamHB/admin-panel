import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingCount = signal(0);
  isLoading = signal(false);

  start() {
    this.loadingCount.update((c) => c + 1);
    this.isLoading.set(true);
  }

  stop() {
    this.loadingCount.update((c) => {
      const newCount = c - 1;
      if (newCount <= 0) this.isLoading.set(false);
      return newCount;
    });
  }
}
