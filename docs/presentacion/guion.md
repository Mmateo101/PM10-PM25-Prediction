# Guion: presentación a los asesores (15 de diciembre de 2026)

Duración estimada: 12–14 minutos. El reparto de quién habla es una propuesta: cámbienlo si quieren.
Regla para todos: **no lean la pantalla.** En la pantalla solo están los nombres; la explicación es lo que dicen ustedes.

---

## Parte 1. Este es nuestro proyecto (≈1 min)

### Portada — **Mateo**

> Buenas tardes, Dra. Blanca, Dr. Raúl. Gracias por el tiempo.
>
> Somos Mateo, Biniza, Ian, Fernando y Miguel, del Data Science Club, y les venimos a presentar nuestro proyecto de investigación: **predecir PM10 y PM2.5 en la Ciudad de México.**
>
> La presentación tiene dos partes. Primero les contamos rápido qué hicimos en estas semanas. Y después les presentamos toda la idea: qué problema encontramos, nuestra pregunta de investigación, los objetivos, con qué datos vamos a trabajar y qué les vamos a entregar el 12 de enero.

---

## Parte 2. Qué hicimos en estas semanas (≈3 min)

### Organización — **Mateo**

> Primero, cómo nos organizamos. Todas las tareas viven en GitHub, como issues, así cada quien sabe qué le toca y para cuándo. Los papers los guardamos en una biblioteca compartida de Zotero. Y tuvimos tres juntas, una por semana, para ponernos de acuerdo.
>
> Cada uno se fue a investigar un tema distinto. Les va a contar cada quien lo suyo.

### Modelos para la CDMX — **Miguel**

> Yo me fui por el lado de los modelos. El paper más cercano a lo que queremos hacer es el de Ramírez-Montañez, de 2021. Usan justo los datos de la RAMA, PM10 y PM2.5, de 2005 a 2019, y comparan tres redes recurrentes: Elman, LSTM y GRU. La que mejor les funcionó fue la GRU.
>
> Lo que nos gustó es que es la Ciudad de México, con los mismos datos que nosotros tenemos.

### Entender los datos — **Ian**

> Yo me enfoqué en entender los datos antes de modelar. Leí un análisis estadístico de PM10 en Monterrey, de 2010 a 2018, que hace justo eso: primero analiza los datos y luego decide qué técnica usar.
>
> Y encontré otro enfoque que me pareció muy interesante: el análisis topológico de datos. En Malasia lo usaron para detectar episodios de alta contaminación, que son justo los momentos que más nos importan.

### Datos faltantes — **Biniza**

> Yo me fui con los datos faltantes, porque la base de la RAMA tiene muchos huecos.
>
> Lo primero que aprendí es que no todos los faltantes son iguales. Pueden faltar completamente al azar, eso es MCAR. Pueden faltar por algo que sí vemos, por ejemplo, otra variable; eso es MAR. O pueden faltar por el propio valor que no vemos, por ejemplo, un sensor que falla justo cuando la contaminación está muy alta; eso es MNAR.
>
> Y para rellenarlos vi los métodos clásicos: EM y MICE.

### Grafos y GRIN — **Mateo**

> Yo me fui por los grafos. La idea es pensar las estaciones como nodos de una red, conectados por la distancia que hay entre ellas o por la dirección del viento.
>
> Sobre eso existe GRIN, de 2022, que junta grafos con redes recurrentes para rellenar huecos: para adivinar un dato que falta, mira a las estaciones vecinas y mira lo que pasó antes y después en el tiempo.
>
> Y para ubicarnos leímos un survey de Machine Learning aplicado a calidad del aire urbana.

---

## Parte 3. Toda nuestra idea (≈8 min)

### Problemáticas — **cada quien su línea, cierra Mateo**

> *(Mateo)* Cuando juntamos lo que leyó cada quien, encontramos que a lo que existe le falta algo en cada uno de nuestros temas.
>
> *(Miguel)* En modelos: el paper de la Ciudad de México solo usa la historia de PM. No mete clima, y no dice a cuántas horas está prediciendo.
>
> *(Ian)* En análisis de datos: los papers se van directo al modelo, sin un análisis estadístico que justifique por qué usan esa técnica.
>
> *(Biniza)* En datos faltantes: nadie revisa por qué faltan los datos antes de elegir cómo rellenarlos.
>
> *(Mateo)* Y en grafos: la imputación no aprovecha que las estaciones están relacionadas, ni que los contaminantes se mueven juntos. Y no encontramos GRIN aplicado a la Ciudad de México.
>
> Entonces, en conjunto: no encontramos un trabajo que junte análisis estadístico, imputación con grafos y redes recurrentes para la ciudad. **Ese hueco es nuestro aporte.**

### Pregunta de investigación — **Mateo**

> De ahí sale nuestra pregunta:
>
> *¿Cómo podemos usar la correlación entre contaminantes, la dependencia entre estaciones y la autocorrelación en el tiempo para elegir el mejor método de imputación de los datos faltantes de PM10 en la Ciudad de México?*
>
> Dicho de otra forma: cuando falta un dato de PM10, hay tres lugares donde buscar pistas. Los otros contaminantes que se midieron a esa misma hora. Las estaciones de al lado. Y lo que pasó en las horas de antes y de después. La pregunta es cómo usar esas tres pistas para elegir el mejor método.
>
> Y empezamos por imputar porque es el primer paso para predecir: si entrenamos un modelo con huecos mal rellenados, aprende patrones que no existen.

### Objetivos — **Mateo**

> El objetivo general es encontrar qué método reconstruye mejor los datos faltantes de PM10, como base para después predecir PM10 y PM2.5.
>
> Lo partimos en cuatro pasos:
>
> Uno, **construir la base de datos**: una sola tabla, por estación y por hora, que junte contaminantes, meteorología y otras fuentes.
>
> Dos, **el análisis exploratorio**: cuántos datos faltan, de qué tipo son los faltantes y qué tan correlacionado está todo.
>
> Tres, **elegir las técnicas** con base en ese análisis, de lo más simple a lo más complejo: interpolación, luego EM y MICE, luego redes recurrentes y al final GRIN.
>
> Y cuatro, **evaluarlas**: tomamos datos reales, los escondemos a propósito, dejamos que cada método los rellene y medimos qué tanto se equivoca, por tamaño de hueco y por estación.
>
> Los dos primeros son los que les vamos a entregar el 12 de enero.

### Bases de datos y variables — **Fernando**

> Yo les cuento con qué datos vamos a trabajar. La regla que usamos para elegir cada variable es que explique cómo se **forma**, cómo se **acumula** o cómo se **mueve** el material particulado.
>
> La base principal es la **RAMA**, la red de monitoreo de la ciudad, con datos por hora. Ya la tenemos descargada. De ahí tomamos PM10, que es lo que vamos a rellenar, y PM2.5, que es la parte fina del PM10 y por eso es lo que más se le parece. También PMCO, la parte gruesa, que es polvo y construcción. NO2 y CO, que vienen sobre todo del tráfico. SO2, que viene de la industria y del Popocatépetl. Y ozono, que nos dice cuándo hay fotoquímica, que también forma partículas.
>
> La segunda es **REDMET**, la red meteorológica. La temperatura, porque en las mañanas frías se forma una inversión térmica que actúa como tapa y atrapa las partículas. La humedad, porque las partículas absorben agua y crecen. La velocidad del viento: con poco viento se acumula, con mucho se levanta polvo. La dirección del viento, que nos dice de qué estación a qué estación viaja el aire; eso es justo lo que vamos a usar para conectar el grafo. La presión, porque la alta presión estabiliza la atmósfera. Y la radiación, que impulsa la fotoquímica.
>
> Y proponemos agregar bases nuevas. Los **metadatos de las estaciones**, porque sin coordenadas no hay grafo. Un **calendario** con festivos, fuegos artificiales, contingencias y Hoy No Circula, porque las emisiones siguen la vida de la ciudad. Si nos da tiempo para el 12, **ERA5**, que tiene la altura de la capa límite, algo que REDMET no mide. Y **NASA FIRMS**, con los incendios.
>
> Un ejemplo de por qué importan: en mayo de 2019 se activó una contingencia extraordinaria por PM2.5. La causa fueron incendios cercanos más un sistema de alta presión. Con solo la historia de PM no se puede explicar ese episodio.

### Análisis exploratorio — **Ian**

> Lo que sigue es el análisis exploratorio, y eso es lo que les vamos a entregar el 12 de enero, junto con la base de datos.
>
> Una aclaración importante: del 20 de diciembre al 2 de enero no vamos a trabajar. Entonces son **dos semanas de trabajo**: esta semana y la primera de enero.
>
> En el análisis vamos a ver cuántos valores faltan y de qué tamaño son los huecos. Vamos a probar si los faltantes son MCAR, MAR o MNAR. Vamos a medir la correlación entre contaminantes, y de los contaminantes con la meteorología. Vamos a ver qué tanto se parecen las estaciones según la distancia. Y la autocorrelación en el tiempo, con ACF y PACF.
>
> Cada una de esas cosas responde a una parte de la pregunta de investigación.

### Cosas que tenemos que aprender — **Miguel**

> Para hacer todo esto tenemos que aprender varias cosas, y queremos ser honestos con eso.
>
> En la parte de machine learning: redes neuronales, las recurrentes Elman, LSTM y GRU, y los métodos de imputación como MICE y GRIN.
>
> En estadística: análisis multivariado, series de tiempo con ACF y PACF, y las pruebas para saber si los faltantes son MCAR, MAR o MNAR.
>
> Y las herramientas: pandas para armar la base, statsmodels y scikit-learn para la estadística, y PyTorch con sus librerías para redes y grafos, que ya traen GRIN listo. Y para el análisis topológico, giotto-tda, para estudiar episodios extremos.

### Timetable: quién hace qué — **Mateo**

> Y para cerrar, cómo nos vamos a repartir el trabajo.
>
> Lo dividimos en cuatro tipos de tarea: **cosas que aprender, la base de datos, los notebooks y los documentos.**
>
> Esta semana, del 15 al 19, cada quien aprende la herramienta de su tema. Al mismo tiempo, yo limpio la RAMA y Fernando descarga y limpia REDMET.
>
> Descansamos del 20 de diciembre al 2 de enero.
>
> Regresando, del 4 al 6 de enero, Fernando y yo armamos la tabla maestra, por estación y por hora. Mientras, cada quien hace su notebook del análisis: Biniza, los datos faltantes; Ian, las correlaciones; Miguel, las series de tiempo; y yo, la dependencia entre estaciones.
>
> En documentos: Fernando hace el diccionario de datos, y del 9 al 11 juntamos todo en un reporte del análisis exploratorio que coordina Ian.
>
> Y el **12 de enero** les entregamos la base de datos y el análisis exploratorio.

### Cierre — **Mateo**

> Eso es todo. Nos gustaría mucho escuchar qué opinan, sobre todo de la pregunta de investigación y de las variables. ¿Nos falta algo o algo sobra?
>
> Muchas gracias.

---

## Preguntas que nos pueden hacer (preparar respuesta)

| Pregunta probable | Quién responde | Idea de respuesta |
| --- | --- | --- |
| ¿Por qué imputar y no predecir directo? | Mateo | Imputar es el primer paso: un modelo entrenado con huecos mal rellenados aprende patrones falsos. La predicción es la etapa siguiente. |
| ¿Cómo van a probar MNAR si no se ve el valor? | Biniza | No se puede probar directamente; se descarta MCAR con la prueba de Little, se modela MAR con regresión logística del indicador de faltante, y MNAR se discute con análisis de sensibilidad. |
| ¿Qué periodo de datos van a usar? | Fernando | Lo decidimos con el análisis de cobertura del 12 de enero: el periodo donde la mayoría de las estaciones tengan datos. |
| ¿Cómo saben que un método es mejor? | Miguel | Escondemos datos reales con huecos realistas y medimos MAE y RMSE por tamaño de hueco, estación y temporada. |
| ¿Por qué grafos y no solo distancia? | Mateo | El grafo deja usar distancia y viento a la vez, y GRIN aprende cuánto pesa cada vecino en lugar de fijarlo a mano. |
