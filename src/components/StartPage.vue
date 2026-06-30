<template>
    <div class="start">
        <div class="logo">
            <h1>SmArt Agency</h1>
        </div>

        <nav>
            <a href="#" class="about_us">О нас</a>
            <a href="#" class="our_clients">Наши клиенты</a>
            <a href="#" class="service">Услуги</a>
        </nav>

        <hr>

        <div class="start_text_1"
        :style="{ textDecoration: decorFirst, fontSize: sizeFirst + 'px'}">
            <p
            @click="contentFirstChange"
            @mouseenter="accentFirst"
            @mouseleave="normalizeFirst"
            >{{contentFirst[currentIndexFirst]}}</p>
        </div>

        <div class="start_text_2">
            <p
            :style="{ textDecoration: decorSecond, fontSize: sizeSecond + 'px'}"
            @click="contentSecondChange"
            @mouseenter="accentSecond"
            @mouseleave="normalizeSecond"
            >{{contentSecond[currentIndexSecond]}}</p>
        </div>

        <button class="contact_us">Свяжитесь с нами</button>
    </div>
    
       
    
    
</template>
<script>
//import { gsap } from 'gsap';
export default {

    
    name: 'StartPage',
    data(){
        return{
            contentFirst:['Мы практикуем инновационный подход в подборе и найме лучших IT специаистов в крупнейшние компании',
                'У нас есть опыт работы с компаниями и проектами из разных областей'
            ],
            contentSecond:['Мы помогаем компаниям в короткие сроки найти лучишх сотрудников, формировать отделы и реализоваться разработчикам',
                'У нас содержится большая база специалстов разной направленности, которую мы ежедневно обновляем'
            ],
            currentIndexFirst:0,
            currentIndexSecond:0, 
            decorFirst:'none',
            sizeFirst:30,
            decorSecond:'none',
            sizeSecond:30
        }
    },
    methods: {
        contentFirstChange(){
            if (this.currentIndexFirst === 0) {
                this.currentIndexFirst++ 
            }
            else{
                this.currentIndexFirst = 0
            }
        },
        contentSecondChange(){
            if (this.currentIndexSecond === 0) {
                this.currentIndexSecond++
            }
            else{
                this.currentIndexSecond = 0
            }
        },
        accentFirst(){
            this.decorFirst = "underline white"
            this.sizeFirst = this.sizeFirst + 5

        },
        normalizeFirst(){
            this.decorFirst = 'none'
            this.sizeFirst = 30
        },
        accentSecond(){
            this.decorSecond = "underline"
            this.sizeSecond = this.sizeFirst + 5

        },
        normalizeSecond(){
            this.decorSecond = 'none'
            this.sizeSecond = 30
        }
        
    }
}

    
    
    

</script>

<style scoped>


</style>