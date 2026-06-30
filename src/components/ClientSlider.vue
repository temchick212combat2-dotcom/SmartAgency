<template>
    <div class="clients">
        <h2>Наши клиенты</h2>
        <div class="slider">
            <button></button>
            <div class="slide" >
                <button class="control"
                @click="nextSlide">Далее</button>
                <img
                :src="slides[currentIndex].logo" alt="">
                <img 
                :src="slides[currentIndex].client" alt="">
                <p>{{slides[currentIndex].name}}</p>
                <p>{{slides[currentIndex].comment}}</p>
                <button class="control"
                @click="prevSlide">Назад</button>
            </div>
        </div>
    </div>
    
</template>
  
<script>

export default{
    name:'ClientSlider',
    data(){
        return{
            slides: [
  {
    logo: require('../assets/img/logos/logo0.png'),
    client: require('../assets/img/clients/client0.jpg'),
    name: 'Федоров Ю.А',
    comment: 'Отличная работа по подбору сотрудников. Все специалисты, которых нам предоставили, прекрасно справляются со своими обязанностями.'
  },
  {
    logo: require('../assets/img/logos/logo1.png'),
    client: require('../assets/img/clients/client1.jpg'),
    name: 'Иванова М.П',
    comment: 'Благодаря вашей компании мы за короткие сроки смогли полностью укомплектовать отдел разработки. Рекомендую всем!'
  },
  {
    logo: require('../assets/img/logos/logo2.png'),
    client: require('../assets/img/clients/client2.jpg'),
    name: 'Сергеев К.Ш',
    comment: 'Сотрудники, предоставленные вашей компанией, проявили себя как высококвалифицированные специалисты. Большое спасибо!'
  },
  {
    logo: require('../assets/img/logos/logo3.png'),
    client: require('../assets/img/clients/client3.jpg'),
    name: 'Петров Р.А',
    comment: 'Мы остались очень довольны качеством и скоростью подбора персонала. Ваша компания - лучший выбор для IT-специалистов!'
  }
],
currentIndex:0

        }
    },
    methods:{
        indexmin(){
            if (this.currentIndex !== 0) {
                this.currentIndex--
            }
            else{
                this.currentIndex = this.slides.length - 1

            }
            
        },
        prevSlide() {
      this.currentIndex = Math.max(this.currentIndex - 1, 0);
    },
    nextSlide() {
      this.currentIndex = Math.min(this.currentIndex + 1, this.slides.length - 1);
    }
        }
    }

</script>
  
<style lang="">
    
</style>