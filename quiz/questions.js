/* Questions. p = question, o = options, a = position of the right option (first is 0), e = explanation, d = optional table. */
const QUIZ = [
{id:"stats", name:"Statistics", topics:[
 {name:"What statistics is", qs:[
  {"p":"A researcher surveys 200 students at one school and uses the results to draw conclusions about all business students in the country. Which branch of statistics is this?","o":["Descriptive statistics","Inferential statistics","Summation statistics","Ordinal statistics"],"a":1,"e":"Inferential statistics studies samples and then generalizes to the population they were drawn from. Descriptive statistics only organizes and summarizes the observed data."},
  {"p":"Which activity belongs to descriptive statistics?","o":["Predicting national results from a sample","Drawing a bar chart and computing the mean of collected data","Testing whether a sample represents its population","Generalizing a survey to all customers"],"a":1,"e":"Descriptive statistics covers graphic representations and numerical summaries of the data actually observed."},
  {"p":"A multinational records the salary increase of every one of its 2,125 employees. For a study of that company, these 2,125 employees are…","o":["A sample","A population","A statistic","A datum"],"a":1,"e":"A population is the set of all individuals of interest in a study. Every employee is included, so this is the population."},
  {"p":"A researcher computes the average age of 200 surveyed students. This value is a…","o":["Parameter","Datum","Statistic","Variable"],"a":2,"e":"A statistic describes a sample. A parameter describes a whole population."},
  {"p":"A company averages the salary increase of all 2,125 of its employees. That average is a…","o":["Statistic","Parameter","Sample","Raw score"],"a":1,"e":"It is computed from every individual in the population, so it is a parameter."},
  {"p":"A single measurement, such as one employee's salary increase of €12, is called…","o":["Data","A data set","A datum (raw score)","A parameter"],"a":2,"e":"Datum is singular: one measurement or observation, also called a score or raw score. Data is plural."},
  {"p":"In a study of students at one school, which of these is a variable?","o":["The name of the school","Each student's age","The year 2023, shared by everyone surveyed","The total number of students enrolled"],"a":1,"e":"A variable is a characteristic that takes different values for different individuals. The other options are the same for every student."},
  {"p":"A pollster interviews 1,000 voters to estimate the opinion of 25 million voters. Which is correct?","o":["1,000 = population, 25 million = sample","1,000 = sample, 25 million = population","Both are samples","Both are populations"],"a":1,"e":"The sample is the selected subset, intended to represent the population of interest."}
 ]},
 {name:"Variables and measurement scales", qs:[
  {"p":"Respondents rate their chocolate addiction as Not at all / A little / A lot / Passionately / Completely crazy. What is the scale?","o":["Nominal","Ordinal","Interval","Ratio"],"a":1,"e":"The categories are qualitative and follow a natural order, so the scale is ordinal."},
  {"p":"Eye colour (blue, black, brown, green) is measured on which scale?","o":["Nominal","Ordinal","Discrete","Continuous"],"a":0,"e":"The categories have different names but no order and no quantitative distinction. That is a nominal scale."},
  {"p":"“Number of financial products held by a client” is a…","o":["Continuous quantitative variable","Discrete quantitative variable","Nominal qualitative variable","Ordinal qualitative variable"],"a":1,"e":"It takes separate whole values (0, 1, 2, …) with nothing in between, so it is discrete."},
  {"p":"A student's height in centimetres is a…","o":["Discrete quantitative variable","Continuous quantitative variable","Ordinal variable","Nominal variable"],"a":1,"e":"Between any two heights there are infinitely many possible values, so height is continuous."},
  {"p":"Moroccan postal codes such as 20000 and 10000 are…","o":["Quantitative discrete","Quantitative continuous","Qualitative nominal","Qualitative ordinal"],"a":2,"e":"They are written with digits, but adding or averaging them makes no sense. They are labels, so the variable is nominal."},
  {"p":"Eye colours are coded 1 = blue, 2 = black, 3 = brown, 4 = green, and the mean code is 2.3. What does 2.3 mean?","o":["Most people have black eyes","The average eye colour is between black and brown","Nothing: arithmetic on a qualitative variable makes no sense","The distribution is skewed"],"a":2,"e":"For a qualitative variable, arithmetic operations don't make sense. The codes are labels, not quantities."},
  {"p":"Which of these variables is ordinal?","o":["Blood type","Nationality","Customer satisfaction: Low / Medium / High","City of birth"],"a":2,"e":"Only satisfaction has categories in a meaningful order. The others are nominal."},
  {"p":"Quantitative variables are measured on which scales?","o":["Nominal and ordinal scales","Interval and ratio scales","Discrete and categorical","Population and sample"],"a":1,"e":"Qualitative variables split into nominal and ordinal; quantitative variables split into interval and ratio."}
 ]},
 {name:"Summation operator", qs:[
  {"p":"Write out Σ xᵢ for i = 2 to 4.","o":["x₁ + x₂ + x₃ + x₄","x₂ + x₃ + x₄","x₂ · x₃ · x₄","2 + 3 + 4"],"a":1,"e":"The sum runs from the lower bound p = 2 to the upper bound q = 4: x₂ + x₃ + x₄."},
  {"p":"Which expression equals Σ xᵢ for i = 1 to n?","o":["Σ xᵢ for i = 0 to n","Σ xⱼ for j = 1 to n","n · xᵢ","Σ i for i = 1 to n"],"a":1,"e":"The index is a dummy (“silent”) letter. Renaming i to j changes nothing."},
  {"p":"What is Σ k for i = 3 to 7, where k is a constant?","o":["7k","4k","5k","10k"],"a":2,"e":"A constant summed from p to q gives (q − p + 1)·k = (7 − 3 + 1)·k = 5k."},
  {"p":"Compute Σ 4 for i = 1 to 6.","o":["4","10","24","46"],"a":2,"e":"Σ k for i = 1 to n equals n·k = 6 × 4 = 24."},
  {"p":"Given Σaᵢ = 10 and Σbᵢ = 4, compute Σ 3(aᵢ + bᵢ).","o":["17","42","14","34"],"a":1,"e":"Σ k(aᵢ + bᵢ) = kΣaᵢ + kΣbᵢ = 3·10 + 3·4 = 42."},
  {"p":"For x = 2, 5, 1, 4, compute Σ xᵢ².","o":["12","46","144","24"],"a":1,"e":"Square first, then add: 4 + 25 + 1 + 16 = 46. (Σxᵢ)² = 12² = 144 is a different quantity."},
  {"p":"For x = 2, 5, 1, 4, compute Σ (xᵢ − 3).","o":["0","9","−3","12"],"a":0,"e":"Σ(xᵢ − 3) = Σxᵢ − 4·3 = 12 − 12 = 0. The mean is 3, and deviations from the mean always sum to zero."},
  {"p":"Which rule is NOT generally true?","o":["Σ(aᵢ + bᵢ) = Σaᵢ + Σbᵢ","Σ k·aᵢ = k·Σaᵢ","Σ(aᵢ · bᵢ) = Σaᵢ · Σbᵢ","Σ k (i = 1 to n) = n·k"],"a":2,"e":"The sum of products is not the product of sums. Try a = (1, 2), b = (1, 2): Σaᵢbᵢ = 5 but ΣaᵢΣbᵢ = 9."}
 ]},
 {name:"Qualitative data: tables and graphs", qs:[
  {"p":"In the eye-colour survey of 300 people, 160 have black eyes. What is their proportion?","o":["0.160","0.533","0.200","0.875"],"a":1,"e":"pᵢ = fᵢ / N = 160 / 300 = 0.533, or 53.3%.","d":[["Colour","Blue","Black","Brown","Green"],["fᵢ","60","160","40","40"]]},
  {"p":"Eye-colour survey of 300 people. What percentage have brown or green eyes?","o":["13.3%","26.7%","40%","80%"],"a":1,"e":"(40 + 40) / 300 = 0.267, so 26.7%.","d":[["Colour","Blue","Black","Brown","Green"],["fᵢ","60","160","40","40"]]},
  {"p":"In any frequency table, the proportions pᵢ always sum to…","o":["N","100","1","The number of categories"],"a":2,"e":"Σpᵢ = Σfᵢ / N = N / N = 1 (or 100% when expressed in percent)."},
  {"p":"In a pie chart of the eye-colour data, what angle does the Blue slice (20%) take?","o":["20°","36°","72°","90°"],"a":2,"e":"A full circle is 360°, so 0.20 × 360° = 72°."},
  {"p":"Which graph is NOT suitable for a nominal variable?","o":["Pie chart","Bar chart","Histogram","Frequency table"],"a":2,"e":"Nominal data uses pie and bar charts. Histograms are for continuous quantitative variables."},
  {"p":"When drawing a bar chart for an ordinal variable, you must…","o":["Sort bars from tallest to shortest","Keep categories in their natural order","Use a pie chart instead","Use unequal bar widths"],"a":1,"e":"Ordinal categories have an order, and the chart should keep it, for example from “Not at all” to “A lot”."},
  {"p":"130 people rated their chocolate addiction. How many said “A lot” or more?","o":["40","72","95","120"],"a":2,"e":"C + D + E = 40 + 32 + 23 = 95. Counting “at least” only makes sense because the scale is ordered.","d":[["Level","A: Not at all","B: A little","C: A lot","D: Passionately","E: Crazy"],["fᵢ","10","25","40","32","23"]]},
  {"p":"130 people rated their chocolate addiction. What proportion answered “Passionately”?","o":["32%","24.6%","17.7%","30.8%"],"a":1,"e":"32 / 130 = 0.246, so 24.6%.","d":[["Level","A: Not at all","B: A little","C: A lot","D: Passionately","E: Crazy"],["fᵢ","10","25","40","32","23"]]}
 ]},
 {name:"Discrete variables: frequencies and cumulatives", qs:[
  {"p":"Clients by number of financial products (N = 360). What proportion hold exactly 1 product?","o":["0.286","0.319","0.606","0.115"],"a":1,"e":"p = 115 / 360 = 0.319.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"Clients by number of financial products (N = 360). How many hold 2 products or fewer?","o":["95","218","313","347"],"a":2,"e":"Increasing cumulative frequency at x = 2: 103 + 115 + 95 = 313.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"Clients by number of financial products (N = 360). How many hold 3 products or more?","o":["35","47","313","348"],"a":1,"e":"Decreasing cumulative frequency at x = 3: 35 + 10 + 2 = 47.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"Clients by number of financial products (N = 360). What proportion hold at least 1 product?","o":["28.61%","71.39%","60.55%","86.94%"],"a":1,"e":"360 − 103 = 257 clients, and 257 / 360 = 71.39%.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"Clients by number of financial products (N = 360). What proportion hold 4 products or fewer?","o":["2.78%","96.66%","99.44%","100%"],"a":2,"e":"1 − 2/360 = 0.9944, so 99.44%.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"The increasing cumulative frequency at xᵢ is the number of individuals whose value is…","o":["Exactly xᵢ","Less than or equal to xᵢ","Greater than or equal to xᵢ","Strictly greater than xᵢ"],"a":1,"e":"Increasing cumulative counts values ≤ xᵢ. Decreasing cumulative counts values ≥ xᵢ."},
  {"p":"Clients by number of financial products (N = 360). What is the cumulative function Cf(2.5), the number of clients with value ≤ 2.5?","o":["95","218","313","Undefined"],"a":2,"e":"No client holds 2.5 products, so Cf(2.5) = Cf(2) = 313. The function is defined for every real x.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"The cumulative curve of a discrete variable looks like…","o":["A smooth S-curve","A staircase that jumps at each observed value","A straight line","A set of adjacent rectangles"],"a":1,"e":"It stays flat between observed values and jumps by fᵢ at each xᵢ: a step function."}
 ]},
 {name:"Continuous variables: classes, histograms, curves", qs:[
  {"p":"Salary increases are grouped in classes. How many employees had an increase below €5?","o":["615","830","1,445","1,955"],"a":2,"e":"Cumulative frequency at the upper bound 5: 830 + 615 = 1,445.","d":[["Class (€)","[0, 3)","[3, 5)","[5, 10)","[10, 20)","[20, 30)","[30, 50)"],["fᵢ","830","615","510","92","63","15"]]},
  {"p":"Salary increases are grouped in classes of unequal width. Class [5, 10) contains 510 employees. What height should its histogram bar have?","o":["510","102","51","2,550"],"a":1,"e":"With unequal widths you plot the rectified frequency fᵢ / aᵢ = 510 / 5 = 102.","d":[["Class (€)","[0, 3)","[3, 5)","[5, 10)","[10, 20)","[20, 30)","[30, 50)"],["fᵢ","830","615","510","92","63","15"]]},
  {"p":"Salary increases are grouped in classes of unequal width. Which class has the tallest histogram bar?","o":["[0, 3)","[3, 5)","[5, 10)","[10, 20)"],"a":1,"e":"Rectified frequencies: 830/3 = 276.7 and 615/2 = 307.5. The class [3, 5) is denser, even though [0, 3) has more employees.","d":[["Class (€)","[0, 3)","[3, 5)","[5, 10)","[10, 20)","[20, 30)","[30, 50)"],["fᵢ","830","615","510","92","63","15"]]},
  {"p":"In a histogram with unequal class widths, which feature is proportional to the class frequency?","o":["The height of each bar","The width of each bar","The area of each bar","The class centre"],"a":2,"e":"Area = aᵢ × (fᵢ / aᵢ) = fᵢ. The eye reads areas, so areas must carry the frequencies."},
  {"p":"Which graph is the right choice for a continuous variable grouped into classes?","o":["Pie chart","Bar chart","Histogram","Bar chart with ordered categories"],"a":2,"e":"Continuous variables use a histogram plus cumulative curves."},
  {"p":"Reading a value inside a class from the cumulative curve by linear interpolation assumes the observations in that class are…","o":["All at the lower bound","All at the class centre","Uniformly distributed","Normally distributed"],"a":2,"e":"The uniform assumption makes the curve a straight line inside each class, which justifies linear interpolation."},
  {"p":"Using linear interpolation, what proportion of employees had an increase below €15?","o":["≈ 92.0%","≈ 94.2%","≈ 95.0%","≈ 96.3%"],"a":1,"e":"p = 0.920 + (15 − 10)/(20 − 10) × (0.963 − 0.920) = 0.920 + 0.0215 ≈ 94.2%.","d":[["x (€)","0","3","5","10","20","30","50"],["P(x)","0","0.391","0.680","0.920","0.963","0.993","1"]]},
  {"p":"Salary-increase cumulative proportions. What proportion of employees had an increase of €20 or more?","o":["0.7%","3.7%","96.3%","7%"],"a":1,"e":"Decreasing cumulative proportion: 1 − 0.963 = 0.037, so 3.7%.","d":[["x (€)","0","3","5","10","20","30","50"],["P(x)","0","0.391","0.680","0.920","0.963","0.993","1"]]}
 ]},
 {name:"Central tendency", qs:[
  {"p":"Find the median of: 2, 5, 7, 9, 12, 15","o":["7","8","9","8.33"],"a":1,"e":"An even count, so take the middle of the median interval: (7 + 9) / 2 = 8."},
  {"p":"Clients by number of products (N = 360). What is the mean number of products?","o":["2.5","1.28","1.00","0.76"],"a":1,"e":"x̄ = Σfᵢxᵢ / N = (0 + 115 + 190 + 105 + 40 + 10) / 360 = 460 / 360 ≈ 1.28.","d":[["xᵢ","0","1","2","3","4","5"],["fᵢ","103","115","95","35","10","2"]]},
  {"p":"A salary distribution has mean €3,400 and median €2,600. Its shape is…","o":["Symmetric","Skewed right","Skewed left","Bimodal"],"a":1,"e":"Mean > median indicates a right skew: a tail of high values pulls the mean up."},
  {"p":"Group P₁ has 40 people with mean 12; group P₂ has 60 people with mean 7. What is the mean of P₁ ∪ P₂?","o":["9.5","9","10","8"],"a":1,"e":"Weighted mean of the means: (40·12 + 60·7) / 100 = 900 / 100 = 9. Averaging 12 and 7 directly ignores the group sizes."},
  {"p":"A startup's revenue is multiplied by 2 in year 1 and by 8 in year 2. What is the average yearly growth factor?","o":["5","4","10","16"],"a":1,"e":"Growth is multiplicative, so use the geometric mean: G = √(2 × 8) = 4. Check: 4 × 4 = 16 = 2 × 8."},
  {"p":"Which mean is appropriate for averaging speeds in km/h over equal distances?","o":["Arithmetic","Geometric","Harmonic","Weighted arithmetic by time"],"a":2,"e":"The harmonic mean is used for rates such as km/hour or parts/hour."},
  {"p":"A histogram shows two clear peaks. What does this most likely suggest?","o":["The data was mis-recorded","The variable is ordinal","The population mixes sub-populations with different centres","The mean equals the median"],"a":2,"e":"A bimodal or plurimodal distribution points to several sub-populations with different central tendencies."},
  {"p":"Dairy farms by production. Which is the modal class?","o":["[5, 10)","[1, 2)","[3, 5)","[10, 20)"],"a":1,"e":"Classes have unequal widths, so compare densities fᵢ/aᵢ: 26, 35, 29, 26.5, 21, 7.1, 1.25. The highest is [1, 2). Picking [5, 10) by raw count is the classic trap.","d":[["Thousand L","[0, 1)","[1, 2)","[2, 3)","[3, 5)","[5, 10)","[10, 20)","[20, 40)"],["Farms","26","35","29","53","105","71","25"]]}
 ]},
 {name:"Position and dispersion", qs:[
  {"p":"How many deciles divide a distribution?","o":["10","9","4","99"],"a":1,"e":"Quantiles of order k are the (k − 1) values that cut the data into k equal parts, so there are 9 deciles D₁…D₉."},
  {"p":"Salary-increase cumulative table. What is the first quartile Q₁?","o":["≈ 0.75","≈ 1.92","≈ 3.22","≈ 3.00"],"a":1,"e":"0.25 falls in [0, 3): Q₁ = 0 + (0.25 − 0)/(0.391 − 0) × 3 ≈ 1.92.","d":[["x (€)","0","3","5","10","20","30","50"],["P(x)","0","0.391","0.680","0.920","0.963","0.993","1"]]},
  {"p":"Salary-increase cumulative table. What is the third quartile Q₃?","o":["≈ 5.00","≈ 6.46","≈ 7.50","≈ 10.00"],"a":1,"e":"0.75 falls in [5, 10): Q₃ = 5 + (0.75 − 0.680)/(0.920 − 0.680) × 5 = 5 + 1.46 ≈ 6.46. So IQ = Q₃ − Q₁ ≈ 4.54.","d":[["x (€)","0","3","5","10","20","30","50"],["P(x)","0","0.391","0.680","0.920","0.963","0.993","1"]]},
  {"p":"Throwing competition (N = 37 athletes). What is the median distance?","o":["40 m","41 m","42 m","43 m"],"a":1,"e":"The median is the 19th value. Cumulative counts: 6, 10, 13, 17, 20. The 19th athlete falls in the 41 m group.","d":[["Distance (m)","36","37","39","40","41","42","43","44","45","47","48"],["Athletes","6","4","3","4","3","2","3","5","3","2","2"]]},
  {"p":"Which value is NOT one of the five shown on a box (whisker) plot?","o":["Median","First quartile","Arithmetic mean","Maximum"],"a":2,"e":"A box plot shows Min, Q₁, Median, Q₃ and Max. The box spans the interquartile range."},
  {"p":"What is the range of: 2, 4, 4, 4, 5, 5, 7, 9?","o":["5","7","9","2"],"a":1,"e":"R = x_max − x_min = 9 − 2 = 7."},
  {"p":"Compute the population variance and standard deviation of: 2, 4, 4, 4, 5, 5, 7, 9","o":["V = 4, σ = 2","V = 2, σ = 1.41","V = 4.57, σ = 2.14","V = 29, σ = 5.39"],"a":0,"e":"Mean = 40/8 = 5. Mean of squares = 232/8 = 29. V = 29 − 5² = 4, so σ = 2. (4.57 comes from dividing by n − 1, the formula for a sample.)"},
  {"p":"Salary increases are measured in €. In what unit is the variance expressed?","o":["€","€²","%","No unit"],"a":1,"e":"Variance averages squared deviations, so its unit is €². The standard deviation σ = √V returns to €, which is why σ is easier to interpret."}
 ]}
]},
{id:"prob", name:"Probability", topics:[
 {name:"Definitions: trials, events, sample space", qs:[
  {"p":"What is the sample space of an experiment?","o":["One recorded outcome","A subset of possible results","All possible results","A collection of trials"],"a":2,"e":"Sample space = all possible results. An event is a subset of it."},
  {"p":"Flipping a coin once and recording the outcome is a…","o":["Trial","Experiment","Sample space","Compound event"],"a":0,"e":"A trial is observing one event and recording its outcome. Flipping it 20 times would be an experiment."},
  {"p":"Rolling a die, the event “the result is even” is…","o":["A simple event","A compound event","The sample space","An impossible event"],"a":1,"e":"It contains more than one result {2, 4, 6}, so it is compound."},
  {"p":"Rolling a die, the event “the result is 4” is…","o":["A simple event","A compound event","The sample space","A certain event"],"a":0,"e":"It consists of a single point of the sample space."},
  {"p":"You flip two coins. How many results are in the sample space?","o":["2","3","4","6"],"a":2,"e":"Ω = {HH, HT, TH, TT}. HT and TH are different results."},
  {"p":"You draw one card from a standard 52-card deck. What is P(heart)?","o":["1/13","1/4","1/2","13/4"],"a":1,"e":"Probability = favourable outcomes / all possible outcomes = 13/52 = 1/4."},
  {"p":"You roll a fair die. What is P(result > 4)?","o":["1/6","1/3","1/2","2/3"],"a":1,"e":"Favourable results {5, 6}: 2/6 = 1/3."},
  {"p":"Which value cannot be a probability?","o":["0","0.999","1","1.2"],"a":3,"e":"A probability is a proportion of all possible outcomes, so it lies between 0 and 1."}
 ]},
 {name:"Event operations", qs:[
  {"p":"The union A ∪ B occurs when…","o":["Both A and B occur","A or B (or both) occurs","Neither occurs","A occurs but not B"],"a":1,"e":"Union = “or”. Example: a person has blood type A or type B."},
  {"p":"“A person has blood type O” is written as {O or A} ? {O or B}. Which operation replaces “?”","o":["Union ∪","Intersection ∩","Complement","Difference"],"a":1,"e":"Only type O belongs to both sets, so it is their intersection."},
  {"p":"Which pair of properties defines the complement Ã of event A?","o":["A ∪ Ã = ∅ and A ∩ Ã = Ω","A ∪ Ã = Ω and A ∩ Ã = ∅","P(Ã) = P(A)","Ã ⊂ A"],"a":1,"e":"Together A and Ã cover the sample space, and they never occur together (they are incompatible)."},
  {"p":"P(A) = 0.35. What is P(Ã)?","o":["0.35","0.65","0","1.35"],"a":1,"e":"P(Ã) = 1 − P(A) = 0.65."},
  {"p":"As a rule of thumb for combining probabilities, which pairing is correct?","o":["And → add, Or → multiply","And → multiply, Or → add","Both → multiply","Both → add"],"a":1,"e":"“And” (∩) multiplies, “Or” (∪) adds. Strictly, multiplying needs independence and adding needs incompatible events."},
  {"p":"A and B are incompatible, with P(A) = 0.2 and P(B) = 0.5. What is P(A ∪ B)?","o":["0.1","0.7","0.6","0.3"],"a":1,"e":"Incompatible events can't overlap, so P(A ∪ B) = 0.2 + 0.5 = 0.7."},
  {"p":"P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. What is P(A ∪ B)?","o":["0.9","0.7","0.2","0.5"],"a":1,"e":"P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.9 − 0.2 = 0.7. Simply adding (0.9) counts the overlap twice."},
  {"p":"Using the complement, what is P(at least one six in 3 rolls of a die)?","o":["0.5","≈ 0.42","≈ 0.58","1/6"],"a":1,"e":"P(no six) = (5/6)³ = 125/216, so P(at least one) = 1 − 125/216 = 91/216 ≈ 0.42."}
 ]},
 {name:"Types of events and Venn diagrams", qs:[
  {"p":"What is the probability of the impossible event ∅?","o":["1","0.5","0","Undefined"],"a":2,"e":"P(∅) = 0."},
  {"p":"An event with P(A) = 1 is called…","o":["Impossible","Certain","Incompatible","Independent"],"a":1,"e":"The certain event always occurs; the sample space itself has probability 1."},
  {"p":"A and B are incompatible (mutually exclusive). This means…","o":["P(A) = P(B)","A ∩ B = ∅","A ∪ B = ∅","P(A ∩ B) = P(A)·P(B)"],"a":1,"e":"Incompatible events cannot happen together: their intersection is empty."},
  {"p":"You draw two cards from a deck without putting the first back. The two draws are…","o":["Independent: the first trial doesn't change the second","Dependent: the first trial changes the second","Incompatible","Certain"],"a":1,"e":"Without replacement, the first draw changes the deck, so it changes the second draw's probabilities."},
  {"p":"A and B are incompatible and both have non-zero probability. Can they be independent?","o":["Yes, always","No: P(A ∩ B) = 0 but P(A)·P(B) > 0","Only if P(A) = P(B)","Only if A ∪ B = Ω"],"a":1,"e":"Independence needs P(A ∩ B) = P(A)·P(B). Incompatibility forces the left side to 0 while the right side is positive."},
  {"p":"On a Venn diagram, the region outside both circles A and B represents…","o":["A and B","A or B","Not (A or B)","Not (A and B)"],"a":2,"e":"Outside both circles, neither A nor B occurs: Not (A or B) = Ã ∩ B̃."},
  {"p":"Not (A and B) is equal to…","o":["Ã ∩ B̃","Ã ∪ B̃","A ∪ B","∅"],"a":1,"e":"If A and B don't both happen, at least one of them fails: Ã ∪ B̃. Its Venn region is everything except the overlap."},
  {"p":"In a class of 40, 25 take Statistics, 18 take Finance, and 10 take both. How many take neither?","o":["0","7","17","3"],"a":1,"e":"Statistics or Finance: 25 + 18 − 10 = 33. Neither: 40 − 33 = 7."}
 ]},
 {name:"Counting: permutations and combinations", qs:[
  {"p":"Choosing a president, a vice-president and a treasurer from a club calls for…","o":["Combinations: order doesn't matter","Permutations: order matters","Neither","Both give the same result"],"a":1,"e":"The roles are distinct, so the same three people in a different order is a different result."},
  {"p":"In how many ordered ways can 3 podium places be filled from 5 runners?","o":["10","15","60","125"],"a":2,"e":"P(5,3) = 5!/(5 − 3)! = 120/2 = 60."},
  {"p":"In how many ways can 4 different books be arranged on a shelf?","o":["4","16","24","256"],"a":2,"e":"P(4,4) = 4! = 24."},
  {"p":"How many 4-digit PINs use 4 different digits?","o":["10,000","5,040","210","40"],"a":1,"e":"Order matters and no repeats: P(10,4) = 10 × 9 × 8 × 7 = 5,040."},
  {"p":"How many 3-person committees can be chosen from 5 people?","o":["10","15","60","20"],"a":0,"e":"Order doesn't matter: C(5,3) = 5!/(3!·2!) = 10."},
  {"p":"How many ways are there to pick 2 students out of 10 to present?","o":["20","45","90","100"],"a":1,"e":"C(10,2) = 10 × 9 / 2 = 45."},
  {"p":"How are permutations and combinations related?","o":["P(n,r) = C(n,r) × r!","C(n,r) = P(n,r) × r!","P(n,r) = C(n,r) + r","They are always equal"],"a":0,"e":"Each unordered group of r can be ordered in r! ways, so P(n,r) = C(n,r) × r!. Check: 60 = 10 × 6."},
  {"p":"C(8,6) equals…","o":["C(8,2) = 28","48","8","C(6,2) = 15"],"a":0,"e":"Choosing 6 to keep is the same as choosing 2 to leave: C(n,r) = C(n,n − r) = C(8,2) = 28."}
 ]},
 {name:"Conditional probability, Bayes and trees", qs:[
  {"p":"P(A ∩ B) = 0.12 and P(B) = 0.40. What is P(A | B)?","o":["0.048","0.30","0.52","0.28"],"a":1,"e":"P(A | B) = P(A ∩ B) / P(B) = 0.12 / 0.40 = 0.30."},
  {"p":"P(A) = 0.5, P(B) = 0.3, P(A ∩ B) = 0.15. Are A and B independent?","o":["Yes, because P(A ∩ B) = P(A)·P(B)","No, because P(A ∩ B) ≠ 0","No, because P(A) + P(B) < 1","Cannot tell without P(A ∪ B)"],"a":0,"e":"0.5 × 0.3 = 0.15 = P(A ∩ B), which is the definition of independence."},
  {"p":"If A and B are independent, then P(A | B) equals…","o":["P(B)","P(A)","P(A)·P(B)","1"],"a":1,"e":"Knowing B occurred gives no information about A, so P(A | B) = P(A)."},
  {"p":"An urn holds 3 red and 2 blue balls. You draw 2 without replacement. What is P(both red)?","o":["0.36","0.30","0.60","0.50"],"a":1,"e":"Multiply along the tree branch: 3/5 × 2/4 = 6/20 = 0.30. (0.36 assumes replacement.)"},
  {"p":"An urn holds 3 red and 2 blue balls. You draw 2 without replacement. Given the first ball is red, what is P(second ball red)?","o":["3/5","1/2","2/5","3/4"],"a":1,"e":"After one red is removed, 2 red remain out of 4: 2/4 = 1/2."},
  {"p":"Factory A makes 60% of items with 2% defective; factory B makes 40% with 5% defective. P(a random item is defective)?","o":["3.5%","3.2%","7%","2%"],"a":1,"e":"Sum the defective branches: 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032."},
  {"p":"Factory A makes 60% of items with 2% defective; factory B makes 40% with 5% defective. An item is defective. What is the probability it came from factory A?","o":["60%","37.5%","2%","62.5%"],"a":1,"e":"Bayes: P(A | D) = 0.012 / 0.032 = 0.375."},
  {"p":"A disease affects 1% of people. A test detects it 90% of the time and gives a false positive 5% of the time. You test positive. Probability you are sick?","o":["≈ 90%","≈ 50%","≈ 15%","≈ 1%"],"a":2,"e":"Bayes: (0.01·0.90) / (0.01·0.90 + 0.99·0.05) = 0.009 / 0.0585 ≈ 15.4%."}
 ]},
 {name:"Expected value", qs:[
  {"p":"A fair coin is flipped 20 times. What is the expected number of heads?","o":["5","10","20","0.5"],"a":1,"e":"E(X) = n × p = 20 × 0.5 = 10."},
  {"p":"In 20 flips you recorded 12 heads. What is the experimental probability of heads?","o":["0.5","0.6","12","0.4"],"a":1,"e":"Experimental probability = heads recorded / number of trials = 12/20 = 0.6."},
  {"p":"What does the expected value of a random variable tell you?","o":["Its average over many repetitions","The result you will get next time","A value the variable must be able to take","The number of trials needed"],"a":0,"e":"The expected value is the long-run average. It need not be a possible outcome: a fair die averages 3.5."},
  {"p":"X takes values 0, 1, 2 with probabilities 0.5, 0.3, 0.2. What is E(X)?","o":["1","0.7","0.5","1.5"],"a":1,"e":"E(X) = Σ xᵢpᵢ = 0 + 0.3 + 0.4 = 0.7."},
  {"p":"What is the expected value of one roll of a fair die?","o":["3","3.5","4","6"],"a":1,"e":"E(X) = (1 + 2 + 3 + 4 + 5 + 6) × 1/6 = 21/6 = 3.5. The expected value need not be a possible outcome."},
  {"p":"X takes values 10, 20, 30 with probabilities 0.2, 0.5, 0.3. What is E(X)?","o":["20","21","19","60"],"a":1,"e":"E(X) = 2 + 10 + 9 = 21."},
  {"p":"A shop gets 300 visitors a day, and each buys with probability 0.15. Expected number of buyers?","o":["15","45","150","30"],"a":1,"e":"E(X) = n × p = 300 × 0.15 = 45."},
  {"p":"A game costs $5 to play and pays $20 with probability 0.2. What is your expected net gain per game?","o":["+$4","−$1","+$1","−$5"],"a":1,"e":"Expected payout 0.2 × 20 = $4, minus the $5 stake: −$1. On average you lose."}
 ]},
 {name:"Discrete probability laws", qs:[
  {"p":"A Bernoulli variable takes values in…","o":["{1, 2, …, n}","{0, 1}","{0, 1, …, n}","All real numbers"],"a":1,"e":"Bernoulli models a single success (1) or failure (0)."},
  {"p":"X is uniform on {1, 2, …, 10}. What is E(X)?","o":["5","5.5","10","1/10"],"a":1,"e":"Each value has probability 1/10, so E(X) = (n + 1)/2 = 11/2 = 5.5."},
  {"p":"The binomial law B(n, p) counts…","o":["The trial of the first success","The number of successes in n independent Bernoulli trials","Events per unit of time","Waiting time until failure"],"a":1,"e":"Binomial = n Bernoulli trials, combined with C(n,k) ways to place the k successes."},
  {"p":"X ~ B(4, 0.5). What is P(X = 2)?","o":["0.25","0.375","0.5","0.0625"],"a":1,"e":"P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ = 6 × 0.5⁴ = 6/16 = 0.375."},
  {"p":"X ~ B(50, 0.1). What are E(X) and V(X)?","o":["E = 5, V = 4.5","E = 5, V = 5","E = 0.1, V = 0.09","E = 50, V = 45"],"a":0,"e":"E(X) = np = 5 and V(X) = np(1 − p) = 5 × 0.9 = 4.5."},
  {"p":"Each sales call succeeds with probability 0.2. What is P(first success on the 3rd call)?","o":["0.2","0.128","0.008","0.6"],"a":1,"e":"Geometric law: two failures then a success: 0.8² × 0.2 = 0.128."},
  {"p":"A roulette player bets on red after five blacks in a row, sure red is “due”. Which property of the geometric law does this ignore?","o":["Symmetry","Memorylessness","Additivity","Normal convergence"],"a":1,"e":"The geometric law is memoryless: the next trial doesn't depend on past outcomes."},
  {"p":"A call centre receives λ = 2 calls per minute on average (Poisson). What is P(no calls in a given minute)?","o":["≈ 0.135","≈ 0.270","≈ 0.500","0"],"a":0,"e":"P(X = k) = e^(−λ)·λᵏ/k!, so P(X = 0) = e⁻² ≈ 0.135. Poisson also replaces B(n,p) for rare events in many trials (p < 0.1, n > 50)."}
 ]},
 {name:"Continuous laws and approximations", qs:[
  {"p":"X is uniform on [0, 10]. What is P(2 ≤ X ≤ 5)?","o":["0.3","0.5","0.25","3"],"a":0,"e":"For a continuous uniform law, probability = interval length / total length = 3/10."},
  {"p":"A machine fails at rate λ = 0.25 per hour (exponential). What is its MTBF?","o":["0.25 h","4 h","25 h","1 h"],"a":1,"e":"E(X) = 1/λ = 4 hours, the mean time between failures."},
  {"p":"A machine fails at rate λ = 0.25 per hour (exponential). What is the probability it runs more than 4 hours without failing?","o":["≈ 0.25","≈ 0.37","≈ 0.63","≈ 0.75"],"a":1,"e":"P(X > x) = e^(−λx) = e^(−1) ≈ 0.368."},
  {"p":"A machine with failure rate λ = 0.25 per hour (exponential) has already run 10 hours. What is the probability it runs 4 more hours?","o":["≈ 0.08","≈ 0.37","≈ 0.03","0"],"a":1,"e":"The exponential law is memoryless: the past doesn't change the future, so it is still e⁻¹ ≈ 0.37."},
  {"p":"Which law generalizes the exponential to the waiting time until the k-th occurrence, as used in queues?","o":["Uniform","Gamma","Student","Chi-square"],"a":1,"e":"The Gamma law extends the exponential (k = 1) to the k-th arrival."},
  {"p":"Exam scores follow N(100, 15). What is the standardized (centred, reduced) value of a score of 130?","o":["2","30","1.3","0.5"],"a":0,"e":"Z = (X − μ)/σ = (130 − 100)/15 = 2."},
  {"p":"When can B(n, p) be approximated by N(np, np(1 − p))?","o":["np and n(1 − p) both greater than 5","p < 0.1 and n > 50","n < 30","λ > 18"],"a":0,"e":"Both expected counts must exceed 5. The λ > 18 condition is for approximating a Poisson law by a normal."},
  {"p":"Which of these laws is defined by two degrees-of-freedom parameters?","o":["Chi-square","Student","Fisher-Snedecor","Normal"],"a":2,"e":"Fisher has k and l degrees of freedom. Chi-square and Student each take one."}
 ]}
]}
];
