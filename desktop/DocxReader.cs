using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Text;
using System.Web.Script.Serialization;
using System.Xml;

// The desktop edition reads only the Word document part. No Office automation,
// script host, external file resolution or extraction of archive paths.
static class DocxReader {
    static string Attr(XmlNode p,XmlNamespaceManager ns,string child) {
        var el=p.SelectSingleNode("./w:pPr/"+child,ns) as XmlElement;
        return el==null?null:el.GetAttribute("val",ns.LookupNamespace("w"));
    }
    static int Number(XmlNode el,XmlNamespaceManager ns,string xpath){
        return 1+el.SelectNodes(xpath,ns).Count;
    }
    public static int Main(){
        try{
            Console.OutputEncoding=new UTF8Encoding(false);
            var bytes=Convert.FromBase64String(Console.In.ReadToEnd());
            if(bytes.Length>2097152)return 1;
            using(var zip=new ZipArchive(new MemoryStream(bytes),ZipArchiveMode.Read)){
                var entry=zip.GetEntry("word/document.xml");
                if(entry==null||entry.Length>4194304)return 1;
                var config=new XmlReaderSettings {DtdProcessing=DtdProcessing.Prohibit,XmlResolver=null,MaxCharactersInDocument=4194304};
                var doc=new XmlDocument {XmlResolver=null};
                using(var input=entry.Open())
                using(var reader=XmlReader.Create(input,config))doc.Load(reader);
                var ns=new XmlNamespaceManager(doc.NameTable);
                ns.AddNamespace("w",doc.DocumentElement.NamespaceURI);
                if(doc.SelectSingleNode("//w:altChunk|//w:drawing|//w:pict|//w:object|//w:footnoteReference|//w:endnoteReference|//w:sym|//w:del|//w:ins",ns)!=null)return 1;
                var rows=new List<object>();
                int paragraph=0;
                foreach(XmlNode p in doc.SelectNodes("/w:document/w:body//w:p",ns)){
                    paragraph++;
                    var line=new StringBuilder();
                    foreach(XmlNode t in p.SelectNodes(".//w:t|.//w:br|.//w:cr|.//w:tab",ns))
                        line.Append(t.LocalName=="t"?t.InnerText:t.LocalName=="tab"?"\t":"\n");
                    if(String.IsNullOrWhiteSpace(line.ToString()))continue;
                    if(rows.Count>=400)return 1;
                    string location="段落 "+paragraph;
                    var cell=p.SelectSingleNode("ancestor::w:tc[1]",ns);
                    if(cell!=null){
                        var table=cell.SelectSingleNode("ancestor::w:tbl[1]",ns);
                        location="表 "+Number(table,ns,"preceding::w:tbl")+" / 行 "+Number(cell.ParentNode,ns,"preceding-sibling::w:tr")+
                            " / 列 "+Number(cell,ns,"preceding-sibling::w:tc")+" / "+location;
                    }
                    rows.Add(new { text=line.ToString(),location=location,style=Attr(p,ns,"w:pStyle"),
                        listId=Attr(p,ns,"w:numPr/w:numId"),level=Attr(p,ns,"w:numPr/w:ilvl") });
                }
                Console.Write(new JavaScriptSerializer().Serialize(rows));
                return 0;
            }
        }catch{return 1;}
    }
}
