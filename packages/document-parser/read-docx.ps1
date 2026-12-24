$ErrorActionPreference='Stop'
[Console]::OutputEncoding=[Text.UTF8Encoding]::new($false)
$bytes=[Convert]::FromBase64String([Console]::In.ReadToEnd())
$stream=[IO.MemoryStream]::new($bytes)
$zip=[IO.Compression.ZipArchive]::new($stream,[IO.Compression.ZipArchiveMode]::Read)
try {
  $entry=$zip.GetEntry('word/document.xml')
  if (!$entry -or $entry.Length -gt 4194304) {throw 'invalid_document_part'}
  $settings=[Xml.XmlReaderSettings]::new()
  $settings.DtdProcessing='Prohibit'
  $settings.MaxCharactersInDocument=4194304
  $reader=[Xml.XmlReader]::Create($entry.Open(),$settings)
  $doc=[Xml.XmlDocument]::new()
  $doc.XmlResolver=$null
  try {$doc.Load($reader)} finally {$reader.Dispose()}
  $ns=[Xml.XmlNamespaceManager]::new($doc.NameTable)
  $w=$doc.DocumentElement.NamespaceURI
  $ns.AddNamespace('w',$w)
  if ($doc.SelectSingleNode('//w:altChunk|//w:drawing|//w:pict|//w:object|//w:footnoteReference|//w:endnoteReference|//w:sym|//w:del|//w:ins',$ns)) {throw 'unsupported_embedded_content'}
  $count=0
  $rows=foreach ($p in $doc.SelectNodes('/w:document/w:body//w:p',$ns)) {
    $parts=foreach ($t in $p.SelectNodes('.//w:t|.//w:br|.//w:cr|.//w:tab',$ns)) {
      switch ($t.LocalName) {'t' {$t.InnerText} 'tab' {[string][char]9} default {[string][char]10}}
    }
    $line=$parts -join ''
    if (!$line.Trim()) {continue}
    if ((++$count) -gt 400) {throw 'document_size'}
    $style=$p.SelectSingleNode('./w:pPr/w:pStyle',$ns)?.GetAttribute('val',$w)
    $num=$p.SelectSingleNode('./w:pPr/w:numPr/w:numId',$ns)?.GetAttribute('val',$w)
    $level=$p.SelectSingleNode('./w:pPr/w:numPr/w:ilvl',$ns)?.GetAttribute('val',$w)
    $loc="段落 $($p.SelectNodes('preceding::w:p',$ns).Count+1)"
    $cell=$p.SelectSingleNode('ancestor::w:tc[1]',$ns)
    if ($cell) {
      $tab=$cell.SelectSingleNode('ancestor::w:tbl[1]',$ns)
      $loc="表 $($tab.SelectNodes('preceding::w:tbl',$ns).Count+1) / 行 $($cell.ParentNode.SelectNodes('preceding-sibling::w:tr',$ns).Count+1) / 列 $($cell.SelectNodes('preceding-sibling::w:tc',$ns).Count+1) / $loc"
    }
    [ordered]@{text=$line;location=$loc;style=$style;listId=$num;level=$level}
  }
  ConvertTo-Json -InputObject @($rows | Where-Object {$_}) -Depth 4 -Compress
} finally {$zip.Dispose();$stream.Dispose()}
