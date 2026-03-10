export interface Owner {
  name?: string
  phone?: string
  email?: string
}

export interface DealerForm{

companyName:string
companyType:string
address:string
gst:string
pan:string

gstFile?:File
panFile?:File

itr?:File
bankStatement?:File
cheques?:File
photo?:File
udyam?:File

financeEnabled:boolean

}