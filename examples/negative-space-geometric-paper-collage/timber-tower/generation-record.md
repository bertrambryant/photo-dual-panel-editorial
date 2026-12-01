# 木构观景塔

[对应原照](source-photo.jpg) · [可直接复制的整图提示词](poster-prompt.txt)

1. 上半将原照等比排进 [原尺寸版式参考 PNG](working/upper-guide.png)，用 [实际背景转译指令](working/upper-generation-prompt.txt) 得到 [原尺寸背景转译底图 PNG](working/generated-upper.png)。该底图随后作为 [实际清场指令](working/upper-clean-background-prompt.txt) 的图像参考。
2. 从原照取木塔和坡道，贴回生成的灰绿无塔底板。保留塔身与坡道的轮廓、比例和实际摄影细节。
3. 下半用原照和 [实际几何拼贴指令](working/lower-generation-prompt.txt) 生成纸拼贴，等比缩放后补同色纸边，按塔身折角与上半对齐。坡道略拉长以概括结构。
