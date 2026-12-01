# 雪地双人

[对应原照](source-photo.jpg) · [可直接复制的整图提示词](poster-prompt.txt)

1. 上半使用 [实际扩景指令](working/upper-outpaint-prompt.txt) 与 [原尺寸扩景版式参考 PNG](working/upper-guide.png) 向右延展雪景。合成时保留原照里的人物、花、动作与衣饰，扩景过渡在右侧背景。
2. 下半使用 [实际转绘指令](working/lower-generation-prompt.txt) 与原照生成 [原尺寸初版下半 PNG](working/generated-lower.png)。这张插画是后续修正的实际参考。
3. 向该底图提交 [实际下半修正指令](working/lower-correction-prompt.txt)，补绘原照中出框的后脚与深鞋，把字标移开裤腿。最后把修正结果与上半合成 1536 × 2048 海报。
