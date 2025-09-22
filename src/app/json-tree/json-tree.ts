import { CommonModule, KeyValue } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-json-tree',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './json-tree.html',
  styleUrl: './json-tree.scss'
})
export class JsonTree implements OnInit{
 constructor() {}

  @Input() data: Object  = {};
  @Input() maxDepth: number = 0;
  expandeChave = new Set<string>();

  ngOnInit(): void {
    this.maxDepth = this.maxDepth ?? 1;
    this.expandirJson(this.data, this.maxDepth);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] || changes['maxDepth']) {
      this.maxDepth = this.maxDepth ?? 1;
      this.expandeChave.clear();
      if (this.data) {
        this.expandirJson(this.data, this.maxDepth);
      }
    }
  }

  atualizarExpansao(): void {
    this.expandeChave.clear();
    if (this.data) {
      this.expandirJson(this.data, this.maxDepth);
    }
  }

  alterarProfundidade(delta: number): void {
    this.maxDepth = Math.max(0, (this.maxDepth ?? 1) + delta);
    this.expandeChave.clear();
    this.expandirJson(this.data, this.maxDepth);
  }

  abrirTudo(): void {
    this.expandirJson(this.data, -1);
  }

  fecharTudo() {
    this.expandeChave.clear();
    this.expandirJson(this.data, 0);
  }

  verificaSeEObjeto(value: any): boolean {
    return value !== null && typeof value === 'object';
  }

  alternar(key: any) {
    if (this.expandeChave.has(key)) {
      this.expandeChave.delete(key);
    } else {
      this.expandeChave.add(key);
    }
  }

  eParaExpandir(key: any): boolean {
    return this.expandeChave.has(key);
  }

  trackByKey(index: number, item: KeyValue<any, any>): any {
    return item.key;
  }

  isArray(value: any): boolean {
    return Array.isArray(value);
  }

  verificaTipo(value: any): string {
    return value === null ? 'null' : typeof value;
  }

  expandirJson(json: any, maxDepth: number, currentDepth = 0, prefix = ''): void {
    if ((maxDepth!=-1  && currentDepth >= maxDepth) || typeof json !== 'object' || json === null) {
      return;
    }

    if (Array.isArray(json)) {
      json.forEach((item, index) => {
        const path = `${prefix}.${index}`;
        this.expandeChave.add(path)
        this.expandirJson(item, maxDepth, currentDepth + 1, path);
      });
    } else {
      for (const key in json) {
        if (json.hasOwnProperty(key)) {
          const path = prefix ? `${prefix}.${key}` : key;
          this.expandeChave.add(path);
          this.expandirJson(json[key], maxDepth, currentDepth + 1, path);
        }
      }
    }
  }
 copiarParaClipboard(): void {
  navigator.clipboard.writeText(JSON.stringify(this.data, null, 2))
    .then(() => {})
  }
}
