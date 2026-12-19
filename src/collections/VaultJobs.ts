import type { CollectionConfig } from 'payload'

// Server-only. Even authenticated REST and GraphQL callers cannot read secrets.
export const VaultJobs:CollectionConfig={
  slug:'vault-jobs', admin:{hidden:true},
  access:{create:()=>false,read:()=>false,update:()=>false,delete:()=>false},
  fields:[
    {name:'owner',type:'relationship',relationTo:'users',required:true,unique:true},
    {name:'repo',type:'text',required:true},
    {name:'ref',type:'text'},
    {name:'folder',type:'text'},
    {name:'credential',type:'textarea',hidden:true,access:{read:()=>false}},
    {name:'minutes',type:'number',required:true,min:5},
    {name:'allowMedia',type:'checkbox',defaultValue:false},
    {name:'autoPublish',type:'checkbox',defaultValue:false},
    {name:'nextRun',type:'date',index:true,required:true},
    {name:'lastRun',type:'date'},
    {name:'result',type:'textarea'},
  ],
}
