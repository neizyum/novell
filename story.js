window.STORY_TEXT = `
[meta]
title="Облачный университет. Небо к фестивалю"
projectId=sky-festival-cloud-university
lang=ru
startScene=s01
mode=debug
engine.optimized=false
transition=fade
transitionMs=210
autosave=true
aboutEnabled=true
aboutTitle="Текущие показатели"
aboutText="{trust}Доверие команды[br]{balance}Устойчивость облака[br][br]Для полёта над площадью нужно не менее 5 баллов по каждому показателю. Для показа у сцены достаточно 4 баллов устойчивости.[br][br]Облачный университет. Небо к фестивалю[br][br]Один день Лиды Синицыной, первокурсницы метеорологического факультета. Вместе с Мироном и Верой ей предстоит подготовить облачного кита к вечернему фестивалю.[br][br]Совместные решения укрепляют доверие, а замеры и испытания повышают устойчивость. После возврата уже пройденный путь закрыт.[br][br]По материалам курсовой работы. Сценарий и иллюстрации дополнены при помощи ChatGPT. Музыка создана для проекта."

[bg]
atelier file=assets/backgrounds/atelier.jpg focusx=0.7
empty file=assets/backgrounds/empty.png
festival file=assets/backgrounds/festival.jpg focusx=0.68
morning file=assets/backgrounds/morning.png
small file=assets/backgrounds/small.png
studio file=assets/backgrounds/studio.png
tower file=assets/backgrounds/tower.png
weather file=assets/backgrounds/weather.jpg focusx=0.65
whale file=assets/backgrounds/whale.png

[char]
lida file=assets/characters/lida.png name="Лида" color=#FFDB9E
lida emotion=calm file=assets/characters/lida.png
lida emotion=serious file=assets/characters/serious.png
lida emotion=happy file=assets/characters/happy.png
miron file=assets/characters/miron.png name="Мирон" color=#FFB299
vera file=assets/characters/vera.png name="Вера" color=#BDE7F3

[audio]
sky file=assets/audio/sky.mp3

[var]
trust = 0
balance = 0
sketch = 0
permit = 0
done01a = false
done01b = false
done02a = false
done02b = false
done03a = false
done03b = false
done04a = false
done04b = false
done05a = false
done05b = false
done06a = false
done06b = false
done07a = false
done07b = false
done08a = false
done08b = false
done09a = false
done09b = false
done10a = false
done10b = false
done11a = false
done11b = false
done12a = false
done12b = false
done13a = false
done13b = false
done14a = false
done14b = false
done15a = false
done15b = false
done16a = false
done16b = false
done17a = false
done17b = false
done18a = false
done18b = false
done19a = false
done19b = false

[scene]

# 01. Кит теряет хвост
scene s01
hide all
if done01a == false && done01b == false
bg whale
menu plain title="Небо к фестивалю"
choice "Начать историю"
  music sky loop
end
end
bg morning
if done01a || done01b
show lida calm
lida: "В журнале осталось пустое место. Посмотрим на ту же секунду с другой стороны."
else
hide all
"Утро. Над площадью Облачного университета плывёт кит. Ещё миг, и он повернётся к пустым скамьям."
hide all
"Я отпускаю кольцо. Хвост кита рвётся, и на страховочную сетку сыплются мокрые клочья."
show miron
miron: "Хвост потянул за собой всё облако… Лида, ты видела?"
show lida serious
lida: "Ленты тянет к сцене, а флюгер смотрит на башню. И я как раз отпустила кольцо."
show vera
vera: "Стоп! До фестиваля у вас остался один пробный выход над сеткой."
hide all
"Я держу облако в потоке, Мирон ведёт рисунок нитью. Чтобы к вечеру кит снова взлетел, нужно разобраться, где мы ошиблись."
"Текущие показатели и условия запуска можно посмотреть в разделе «Информация» по кнопке ⓘ вверху экрана."
end
if done01a
set done01b = true
goto s03
end
if done01b
set done01a = true
goto s02
end
menu plain title=""
choice "Свериться с журналом ветра"
set done01a = true
goto s02
choice "Вместе с Мироном осмотреть сетку"
set done01b = true
goto s03
end

# 02. Запись одной высоты
scene s02
hide all
bg weather
if done06a
show lida serious
lida: "Сетку мы осмотрели. Теперь посмотрю, что записано в башне за ту же минуту."
end
hide all
"В башне пахнет медью. В утреннем журнале есть замеры только у крыши. На полях старой страницы карандашом выведено: «Сверить ленты спуска»."
show lida serious
lida: "Я взяла один прогноз на всю площадь. А ведь у самой сетки ветер мог идти куда угодно."
if done02a
set done02b = true
set trust = trust + 1
goto s05
end
if done02b
set done02a = true
set balance = balance + 1
goto s04
end
menu plain title=""
choice "Проверить поправку на высоту"
set done02a = true
set balance = balance + 1
goto s04
choice "Сверить время поворота с Мироном"
set done02b = true
set trust = trust + 1
goto s05
end

# 03. Узел на сетке
scene s03
hide all
bg morning
if done06a
show miron
miron: "Захвати журнал. Сравним запись с тем, что осталось на сетке."
end
hide all
"На нижней ячейке висит синий жгут. Выше блестят мелкие капли. Мирон снимает с пальца мокрую нить."
show miron
miron: "Я тянул вот здесь. Смотри, как краска собралась у самого узла."
if done03a
set done03b = true
set trust = trust + 1
goto s05
end
if done03b
set done03a = true
set balance = balance + 1
goto s04
end
menu plain title=""
choice "Измерить высоту разрыва"
set done03a = true
set balance = balance + 1
goto s04
choice "Попросить Мирона отметить натяжение на эскизе"
set done03b = true
set trust = trust + 1
goto s05
end

# 04. Замеры у фонарей
scene s04
hide all
bg morning
if done04a || done04b
show lida serious
lida: "Второй замер совпал с первым. Теперь перенесу границу потоков на эскиз."
else
hide all
"Я поднимаю ленту на шесте. Внизу она указывает на сцену. Стоит поднять руку ещё на локоть, и лента хлещет меня по щеке."
show lida calm
lida: "Запишем оба значения. У крыш ветер уже дует в другую сторону."
end
if done04a
set done04b = true
set trust = trust + 1
goto s07
end
if done04b
set done04a = true
set balance = balance + 1
goto s06
end
menu plain title=""
choice "Пустить пробное облачко через оба потока"
set done04a = true
set balance = balance + 1
goto s06
choice "Разметить эскиз вместе с Мироном"
set done04b = true
set trust = trust + 1
goto s07
end

# 05. Две записи одного сбоя
scene s05
hide all
bg atelier
if done05a || done05b
show miron
miron: "Положим вторую запись рядом. Видишь? Те же два такта. Пора придумать знак."
else
hide all
"Мирон ведёт карандаш по бумаге. Я ставлю точку там, где отпустила кольцо. До его отметки ещё две клетки."
show miron
miron: "Раз, два… А вот здесь я повернул. Целых два такта хвост тянуло в разные стороны."
end
if done05a
set done05b = true
set trust = trust + 1
goto s07
end
if done05b
set done05a = true
set balance = balance + 1
goto s06
end
menu plain title=""
choice "Проверить задержку на облачке"
set done05a = true
set balance = balance + 1
goto s06
choice "Вместе придумать сигналы"
set done05b = true
set trust = trust + 1
goto s07
end

# 06. Расходящиеся показания
scene s06
hide all
bg morning
if done06a || done06b
show lida calm
lida: "Обе записи передо мной. Отмечу на эскизе самое раннее время порыва."
else
hide all
"Синий клочок проседает ещё до моей отметки. Я ловлю его у края сетки."
show lida serious
lida: "Порыв пришёл раньше. Успею ещё раз проверить причину или сразу заложу запас в чертёж."
end
if done06a
set done06b = true
set balance = balance + 1
goto s08
end
menu plain title=""
choice "Вернуться к утренней проверке"
set done06a = true
goto s01
choice "Заложить запас на ранний порыв"
set done06b = true
set balance = balance + 1
goto s08
end

# 07. Сигнал на два такта
scene s07
hide all
bg studio
show miron
miron: "Отойди к окну. Так… Пальцев уже не вижу. А теперь раскрой ладонь!"
show lida calm
lida: "Ладонь — меняем поток. Кулак — ждём."
show miron
miron: "Договорились. Кто будет задавать ритм?"
if done07a
set done07b = true
set trust = trust + 1
goto s09
end
if done07b
set done07a = true
set balance = balance + 1
goto s08
end
menu plain title=""
choice "Привязать жест к замерам"
set done07a = true
set balance = balance + 1
goto s08
choice "Дать Мирону выбрать момент по нитям"
set done07b = true
set trust = trust + 1
goto s09
end

# 08. Эскиз с запасом
scene s08
hide all
set sketch = 8
bg studio
if done08a || done08b
show lida calm
lida: "Кладу полоску с изломом на эскиз. Остался второй вариант хвоста."
else
hide all
"Полдень. Я накладываю прозрачную карту потоков на рисунок. Синяя линия делит широкий хвост точно по месту разрыва."
show lida serious
lida: "Если убрать вот этот угол, хвост успеет пройти границу. Только что останется от силуэта?"
end
if done08a
set done08b = true
set trust = trust + 1
goto s11
end
if done08b
set done08a = true
set balance = balance + 1
goto s10
end
menu plain title=""
choice "Укоротить хвост и испытать кольцо"
set done08a = true
set balance = balance + 1
goto s10
choice "Предложить Мирону собрать хвост из частей"
set done08b = true
set trust = trust + 1
goto s11
end

# 09. Рисунок с просветами
scene s09
hide all
set sketch = 9
bg studio
if done09a || done09b
show miron
miron: "Сдвину кальку на ширину излома. Давай испытаем другой вариант."
else
hide all
"Мирон вешает на окно полосы кальки. Я приседаю, чтобы увидеть рисунок снизу. Просветы исчезают."
show lida happy
lida: "С площади это будет один хвост! А если полосы разойдутся на повороте?"
end
if done09a
set done09b = true
set trust = trust + 1
goto s11
end
if done09b
set done09a = true
set balance = balance + 1
goto s10
end
menu plain title=""
choice "Сравнить с коротким цельным хвостом"
set done09a = true
set balance = balance + 1
goto s10
choice "Испытать поворот полос по сигналу"
set done09b = true
set trust = trust + 1
goto s11
end

# 10. Укороченный хвост
scene s10
hide all
bg atelier
hide all
"Короткий хвост держит поворот. Мирон отходит к дальнему окну и щурится."
show miron
miron: "Лида, у нас получился карась. Можно я верну кончик? Одной тонкой полосой."
if done10a
set done10b = true
set trust = trust + 1
goto s13
end
if done10b
set done10a = true
set balance = balance + 1
goto s12
end
menu plain title=""
choice "Сначала проверить боковой порыв"
set done10a = true
set balance = balance + 1
goto s12
choice "Дать Мирону провести пробу"
set done10b = true
set trust = trust + 1
goto s13
end

# 11. Хвост из двух полос
scene s11
hide all
bg studio
hide all
"Из дверей мастерской я вижу целый хвост. На повороте одна полоса догоняет другую. Контур двоится."
show lida serious
lida: "Раз, два, три. Три секунды. За это время зрители успеют насчитать двух китов."
if done11a
set done11b = true
set trust = trust + 1
goto s13
end
if done11b
set done11a = true
set balance = balance + 1
goto s12
end
menu plain title=""
choice "Замерить зазор при порыве"
set done11a = true
set balance = balance + 1
goto s12
choice "Провести поворот вдвоём"
set done11b = true
set trust = trust + 1
goto s13
end

# 12. Излом на пробе
scene s12
hide all
bg studio
if done12a || done12b
show lida calm
lida: "На второй пробе край загнулся у той же отметки. Покажу Вере, когда нужно остановить запуск."
else
hide all
"Сквозняк из щели у окна заламывает хвост. Я прикладываю полоску бумаги к раме и отмечаю место сгиба."
show lida serious
lida: "Теперь я знаю, какой ветер сломает рисунок."
end
if done12a
set done12b = true
set balance = balance + 1
goto s14
end
menu plain title=""
choice "Вернуться к эскизу и сменить конструкцию"
set done12a = true
if sketch == 8 -> s08
goto s09
choice "Записать предел ветра для Веры"
set done12b = true
set balance = balance + 1
goto s14
end

# 13. Согласованный поворот
scene s13
hide all
bg studio
hide all
"Раскрываю ладонь. Мирон отпускает кончик на два такта и подхватывает его в новом потоке. Кит плавно поворачивает."
show lida happy
lida: "Получилось! Запишу время, пока мы оба его помним."
if done13a
set done13b = true
set trust = trust + 1
goto s15
end
if done13b
set done13a = true
set balance = balance + 1
goto s14
end
menu plain title=""
choice "Передать Вере протокол испытаний"
set done13a = true
set balance = balance + 1
goto s14
choice "Вместе показать Вере манёвр"
set done13b = true
set trust = trust + 1
goto s15
end

# 14. Разговор по протоколу
scene s14
hide all
set permit = 14
bg morning
if done14a || done14b
show vera
vera: "Новую репетицию я дать не могу. У вас ещё минута в этом же окне. Меняйте порядок."
else
show vera
vera: "Время вижу, предел ветра тоже. А кто остановит номер, если облако выйдет за сетку?"
hide all
"Вера смотрит на часы и отводит нам несколько минут у сцены."
end
if done14a
set done14b = true
set trust = trust + 1
goto s17
end
if done14b
set done14a = true
set balance = balance + 1
goto s16
end
menu plain title=""
choice "Проверить сетку и высоту запуска"
set done14a = true
set balance = balance + 1
goto s16
choice "Договориться, кто отвечает за остановку"
set done14b = true
set trust = trust + 1
goto s17
end

# 15. Показ на афише
scene s15
hide all
set permit = 15
bg morning
if done15a || done15b
show vera
vera: "Давайте сюда афишу. Зачеркнём первый порядок и впишем новый, пока сцена свободна."
else
hide all
"На обороте афиши Мирон рисует три положения кита. Я провожу границу потоков. Вера обводит место прямо над первым рядом."
show vera
vera: "Вот здесь я вас и проверю. Как будем страховать зрителей?"
end
if done15a
set done15b = true
set trust = trust + 1
goto s17
end
if done15b
set done15a = true
set balance = balance + 1
goto s16
end
menu plain title=""
choice "Показать, как сетка поймает облако"
set done15a = true
set balance = balance + 1
goto s16
choice "Доверить Вере сигнал с площади"
set done15b = true
set trust = trust + 1
goto s17
end

# 16. Контроль с земли
scene s16
hide all
bg morning
hide all
"Я затягиваю крепление сетки. Вера ставит шест с жёлтой лентой на краю рабочей зоны."
show vera
vera: "Если с пульта увидите, что лента вытянулась в струну, берите паузу."
if done16a
set done16b = true
set trust = trust + 1
goto s19
end
if done16b
set done16a = true
set balance = balance + 1
goto s18
end
menu plain title=""
choice "Измерить запас при сильном порыве"
set done16a = true
set balance = balance + 1
goto s18
choice "Проверить сигналы с рабочих мест"
set done16b = true
set trust = trust + 1
goto s19
end

# 17. Расстановка команды
scene s17
hide all
bg morning
show miron
miron: "Отсюда вижу и ладонь, и ленту. Вера, а ты?"
show vera
vera: "У меня вместо Лидиной руки фонарь. Ленту пока вижу."
if done17a
set done17b = true
set trust = trust + 1
goto s19
end
if done17b
set done17a = true
set balance = balance + 1
goto s18
end
menu plain title=""
choice "Испытать порыв под контролем Веры"
set done17a = true
set balance = balance + 1
goto s18
choice "Перестроиться, чтобы видеть друг друга"
set done17b = true
set trust = trust + 1
goto s19
end

# 18. Жёлтая лента
scene s18
hide all
bg morning
if done18a || done18b
show vera
vera: "Второй раз тоже у самой границы. Осталось проверить нижний поток."
else
hide all
"Лента натягивается. Я сжимаю кулак и ставлю кольцо на паузу. Между китом и краем сетки остаётся расстояние в ладонь."
show lida serious
lida: "Удержала. До конца пробы меньше минуты."
end
if done18a
set done18b = true
set balance = balance + 1
goto s20
end
menu plain title=""
choice "Изменить порядок выхода с Верой"
set done18a = true
if permit == 14 -> s14
goto s15
choice "Отметить границу низкого маршрута"
set done18b = true
set balance = balance + 1
goto s20
end

# 19. Первый полный поворот
scene s19
hide all
bg morning
hide all
"Кит описывает дугу над скамейками. Жёлтый флажок в руках Веры тоже кланяется нам."
show vera
vera: "С моего места виден весь поворот! Только вечером ветер опять развернётся. Как раз между номерами."
if done19a
set done19b = true
set trust = trust + 1
goto s21
end
if done19b
set done19a = true
set balance = balance + 1
goto s20
end
menu plain title=""
choice "Закрепить настройки низкого маршрута"
set done19a = true
set balance = balance + 1
goto s20
choice "Отрепетировать вечерние сигналы"
set done19b = true
set trust = trust + 1
goto s21
end

# 20. Контур у сетки
scene s20
hide all
bg festival
hide all
"Вечереет. Нижний поток несёт облако над ближними рядами. На скамьи уже садятся зрители."
show miron
miron: "Я даже веснушки у мальчишки в первом ряду вижу. С такой высоты можно поклониться каждому."
menu plain title=""
choice "Сохранить настройки и готовить полный выход"
set balance = balance + 1
goto s22
choice "Подготовить камерный показ"
set balance = balance + 1
goto s23
end

# 21. Короткая пауза между номерами
scene s21
hide all
bg festival
show vera
vera: "До нас один номер. Ветер сменится на последнем аккорде. Как пойдёте?"
show miron
miron: "По натяжению нити я почувствую разворот раньше, чем мы увидим его на ленте."
menu plain title=""
choice "Доверить Мирону большой поворот"
set trust = trust + 1
goto s22
choice "Заново настроить низкий маршрут"
set balance = balance + 1
goto s23
end

# 22. Последняя сверка
scene s22
hide all
bg tower
hide all
"В башне я переписываю прогноз на карточку для пульта. Рядом Мирон рисует две короткие чёрточки, а Вера проводит красную черту."
show lida calm
lida: "Два такта до поворота. Красная черта — стоп. Забираю карточку. Бежим!"
goto s24

# 23. Показ у сцены
scene s23
hide all
bg festival
show vera
vera: "Я перенесла ваш выход к первым рядам. Теперь край сцены прямо под вами."
show miron
miron: "Оставлю голову и две дуги хвоста. Лида, сколько порывов выдержало кольцо?"
goto s25

# 24. Основной пульт
scene s24
hide all
bg festival
hide all
"Ведущая объявляет наш номер. У основного пульта я сверяю карточку с показаниями кольца."
if trust >= 5 && balance >= 5
menu plain title="Основной пульт"
choice "Провести кита над площадью" -> high
choice "Спуститься к низкому пульту" -> s25
end
else
show vera
vera: "Высокий маршрут закрыт. К низкому пульту, быстро!"
goto s25
end

# 25. Низкий пульт
scene s25
hide all
bg festival
hide all
"Мирон держит короткую нить наготове. До конца паузы несколько секунд."
if balance >= 4
menu plain title="Низкий пульт"
choice "Показать малого кита у сцены" -> low
choice "Погасить кольцо и снять номер" -> cancel
end
else
hide all
"Пробная дуга рвётся ещё над сеткой. Я снимаю руку с рычага."
goto cancel
end

scene high
show lida serious
lida: "Открытая ладонь. Раз… два…"
show miron
miron: "Отпускаю! Теперь держи!"
show vera
vera: "В границах площадки. Ведите до башни!"
bg whale
hide all
"С земли кажется, что кит взмахнул плавником. Он плывёт от сцены до башни, а в дальних рядах за ним тянутся десятки маленьких рук."
hide all
"Мирон протягивает мне карточку проекта. В графе «Автор» тесно, но обе наши подписи помещаются."
hide all
"Кит над площадью"

scene low
bg small
hide all
"Маленький кит поворачивает к фонарям. С соседней улицы его не увидишь, зато мальчишка в первом ряду протягивает ладонь прямо к носу кита."
hide all
"После поклона нас обступают дети. «А как у вас из двух ленточек получился один хвост?» Мирон вытягивает нити и зовёт их поближе."
hide all
"Я переворачиваю карточку и рисую маршрут до самой башни. Пригодится на следующей репетиции."
hide all
"Кит у фонарей"

scene cancel
show lida serious
lida: "Стоп. Гашу кольцо. Вера, отдавай наше время хору."
bg empty
hide all
"Мирон сматывает цветные нити. Сцена остаётся пустой всего на несколько секунд. Потом над площадью поднимается первая нота."
show miron
miron: "А завтра башня во сколько открывается?"
show lida calm
lida: "В семь. Буду ждать тебя у лестницы."
hide all
"Капля с кольца расплывается по странице. Рядом со списком проверок я аккуратно вывожу: «7:00. Вдвоём»."
hide all
"Пустое небо над сценой"
`;
