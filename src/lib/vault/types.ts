export type Change='new'|'update'|'same'|'conflict'
export interface Plan {
  token:string
  notes:Array<{
    path:string; title:string; markdown:string; change:Change
    links:Array<{target:string; path?:string; embed:boolean}>
    backlinks:string[]; conflict?:{local:string;before:string;after:string}
  }>
  assets:Array<{path:string; size:number; digest:string; previous?:string; mime:string; change:Change; image?:string; usedBy:string[]}>
  ignored:number
}
export const supported = /\.(md|png|jpe?g|gif|webp|avif|mp4|mov|webm|mp3|wav|ogg|m4a|pdf|txt|csv|zip)$/i

export type Resolution={choice:'local'|'source'|'merge';markdown?:string}
export type Choices=Record<string,Resolution>
export interface Schedule {
  repo:string;ref:string;folder:string;minutes:number;allowMedia:boolean;autoPublish:boolean
  result:string;nextRun:string;lastRun:string;privateRepo:boolean
}
