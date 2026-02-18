import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Beat {
  taal: string;
  nepaliName?: string;
  id: string;
  nepalBhasa?: string;
  englishTranslation?: string;
  nepalLines?: string[];
  englishLines?: string[];
  media: string;
  error?: boolean;
}

@Component({
  selector: 'app-dhimey-taal',
  templateUrl: './dhimey-taal.component.html',
  styleUrls: ['./dhimey-taal.component.scss']
})
export class DhimeyTaalComponent implements OnInit, OnDestroy {

  beats: Beat[] = [];
  expandedId: string | null = null;
  allExpanded = false;
  expandedIds: Set<string> = new Set();
  taals: string[] = [];
  selectedTaal: string | null = null;
  isSwitching = false;
  canScrollLeft = false;
  canScrollRight = false;
  tabLabelMode: 'taal' | 'nepali' = 'taal';
  isTabLabelFading = false;
  private tabLabelIntervalId: number | null = null;
  private pdfByFolder: Record<string, string> = {
    'assets/dhimey_taal/dyo_taal': 'द्यो-ताल-Dyo-Taal.pdf',
    'assets/dhimey_taal/pra_taal_1': 'प्रताल-१ - Prataal - 1.pdf',
    'assets/dhimey_taal/likhi_taal': 'लिखिं - Likhi - Taal.pdf',
    'assets/dhimey_taal/dyo_chahilegu': 'द्यो चाहिलेगु - Dyo Chahilegu.pdf',
    'assets/dhimey_taal/prataal_extra': 'Prataal Extra.pdf'
  };

  // keep reference to currently playing audio so only one plays at a time
  private currentAudio: HTMLMediaElement | null = null;
  private tabsContainer: HTMLElement | null = null;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<Beat[]>('assets/dhimey_taal/dhimey_taal.json').subscribe({
      next: data => {
        this.beats = data;
        const unique = Array.from(new Set(data.map(d => d.taal))).filter(Boolean) as string[];
        unique.sort();
        this.taals = unique;
        this.selectedTaal = this.taals.length ? this.taals[0] : null;
        this.updateAllExpandedState();
        this.startTabLabelRotation();
        // detect scroll state after tabs render
        setTimeout(() => this.checkTabsScroll(), 100);
      },
      error: err => console.error('Failed to load dhimey details:', err)
    });
  }

  ngOnDestroy(): void {
    if (this.tabLabelIntervalId) {
      window.clearInterval(this.tabLabelIntervalId);
    }
  }

  checkTabsScroll(): void {
    const container = document.querySelector('.taal-tabs');
    if (!container) return;
    
    this.canScrollLeft = container.scrollLeft > 0;
    this.canScrollRight = container.scrollLeft < (container.scrollWidth - container.clientWidth - 5);
  }

  onTabsScroll(event: Event): void {
    const container = event.target as HTMLElement;
    this.canScrollLeft = container.scrollLeft > 0;
    this.canScrollRight = container.scrollLeft < (container.scrollWidth - container.clientWidth - 5);
  }

  getTabLabel(taal: string): string {
    if (this.tabLabelMode === 'taal') return taal;
    const beat = this.beats.find(b => b.taal === taal && b.nepaliName);
    return beat?.nepaliName ?? taal;
  }

  get filteredBeats(): Beat[] {
    if (!this.selectedTaal) return this.beats;
    return this.beats.filter(b => b.taal === this.selectedTaal);
  }

  getAccordionTitle(beat: Beat): string {
    // Filter out metacharacters and get first two valid words
    const filterWords = (text: string): string => {
      const words = text.split(/\s+/)
        .filter(word => !/^[(\[\{\)\]\}]+$/.test(word)) // filter out pure metacharacters
        .slice(0, 2)
        .join(' ');
      return words;
    };

    const nepaliWords = beat.nepalLines?.[0] ? filterWords(beat.nepalLines[0]) : '';
    const englishWords = beat.englishLines?.[0] ? filterWords(beat.englishLines[0]) : '';
    return `${beat.id}. ${nepaliWords} : ${englishWords}`;
  }

  toggleAccordion(beatId: string): void {
    if (this.expandedIds.has(beatId)) {
      this.expandedIds.delete(beatId);
      this.stopAudioIfMatches(beatId);
    } else {
      this.expandedIds.add(beatId);
    }
    this.updateAllExpandedState();
  }

  isExpanded(beatId: string): boolean {
    return this.expandedIds.has(beatId);
  }

  expandAll(): void {
    this.filteredBeats.forEach(beat => this.expandedIds.add(beat.id));
    this.updateAllExpandedState();
  }

  collapseAll(): void {
    // only collapse the visible/filtered beats
    this.filteredBeats.forEach(beat => this.expandedIds.delete(beat.id));
    this.stopCurrentAudio();
    this.updateAllExpandedState();
  }

  toggleAllAccordions(): void {
    if (this.allExpanded) {
      this.collapseAll();
    } else {
      this.expandAll();
    }
  }

  private updateAllExpandedState(): void {
    const visible = this.filteredBeats;
    this.allExpanded = visible.length > 0 && visible.every(b => this.expandedIds.has(b.id));
  }

  selectTaal(taal: string | null) {
    if (this.selectedTaal === taal) return;
    // brief animate-out before switching content
    this.isSwitching = true;
    setTimeout(() => {
      this.selectedTaal = taal;
      // reset accordion expansion state when switching tabs
      this.expandedIds.clear();
      this.allExpanded = false;
      this.stopCurrentAudio();
      this.updateAllExpandedState();
      // animate-in end
      setTimeout(() => this.isSwitching = false, 260);
    }, 120);
    // recheck scroll state when tabs change
    setTimeout(() => this.checkTabsScroll(), 130);
  }

  private startTabLabelRotation(): void {
    if (this.tabLabelIntervalId) {
      window.clearInterval(this.tabLabelIntervalId);
    }
    this.tabLabelIntervalId = window.setInterval(() => {
      this.isTabLabelFading = true;
      window.setTimeout(() => {
        this.tabLabelMode = this.tabLabelMode === 'taal' ? 'nepali' : 'taal';
        this.isTabLabelFading = false;
      }, 250);
    }, 3000);
  }

  onPlay(audio: HTMLMediaElement, beat: Beat) {
    if (this.currentAudio && this.currentAudio !== audio) {
      try { this.currentAudio.pause(); } catch { }
    }
    this.currentAudio = audio;
    beat.error = false;
  }

  onPause(audio: HTMLMediaElement) {
    if (this.currentAudio === audio) {
      this.currentAudio = null;
    }
  }

  onEnded(audio: HTMLMediaElement) {
    if (this.currentAudio === audio) {
      this.currentAudio = null;
    }
  }

  onError(beat: Beat) {
    beat.error = true;
  }

  private stopAudioIfMatches(beatId: string): void {
    if (!this.currentAudio) return;
    const currentBeatId = this.currentAudio.dataset?.['beatId'];
    if (currentBeatId === beatId) {
      this.stopCurrentAudio();
    }
  }

  private stopCurrentAudio(): void {
    if (!this.currentAudio) return;
    try {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    } catch {
      // no-op
    }
    this.currentAudio = null;
  }

  downloadPDF(): void {
    const folder = this.getSelectedTaalFolder();
    if (!folder) {
      console.error('Unable to determine taal folder for PDF download.');
      return;
    }

    const pdfFile = this.pdfByFolder[folder];
    if (!pdfFile) {
      console.error(`No PDF configured for folder: ${folder}`);
      return;
    }

    const link = document.createElement('a');
    link.href = `${folder}/${pdfFile}`;
    link.download = pdfFile;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private getSelectedTaalFolder(): string | null {
    const key = this.selectedTaal ?? this.taals[0];
    if (!key) return null;
    const beat = this.beats.find(b => b.taal === key && b.media);
    if (!beat?.media) return null;
    const parts = beat.media.split('/audio/');
    return parts.length ? parts[0] : null;
  }
}
