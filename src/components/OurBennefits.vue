<template lang="">
    <div class="bennefits">
        <h2>Наши преимущества</h2>
        <div class="bens">
            <div class="ben_1">
                <img
                :style="{transform: `scale(${sc1})`}"
                @click="contentToggleFirst"
                @mouseenter="accentFirst"
                @mouseleave="normalFirst"
                v-if="contentTypeFirst" 
                src="../assets/img/vecteezy_glowing-neon-lightbulb_22516201.png" 
                alt="">
                <p 
                v-else
                @click="contentToggleFirst">Мы тщательно изучаем специфику вашей компании, цели, задачи и особенности проекта и исходя из них выбираем специалиста</p>
                <p>Индивидуальный подход</p>
            </div>
            <div class="ben_2">
                <img
                :style="{transform: `scale(${sc2})`}"
                @click="contentToggleSecond"
                @mouseenter="accentSecond"
                @mouseleave="normalSecond"
                v-if="contentTypeSecond"
                src="../assets/img/vecteezy_retro-90s-neon-lightning-shape-element_25273518.png" 
                alt="">
                <p 
                v-else
                @click="contentToggleSecond">Большой опыт и общирная база сотрудников позволяют нам оперативно находить решения для любой компании и проекта</p>
                <p>Быстрое выполнение</p>
            </div>
            <div class="ben_3">
                <img
                :style="{transform: `scale(${sc3})`}"
                @click="contentToggleThird"
                @mouseenter="accentThird"
                @mouseleave="normalThird"
                v-if="contentTypeThird"
                src="../assets/img/vecteezy_glowing-neon-crown_15241253.png" alt="">
                <p
                v-else
                @click="contentToggleThird">Мы предлагаем специалистов и команды разного уровня подготовки, также действуют скидки для постоянных клиентов</p>
                <p>Доступные цены</p>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: 'OurBennefits',
    data(){
        return{
            contentTypeFirst:true,
            contentTypeSecond:true,
            contentTypeThird:true,
            sc1: 1,
            sc2: 2,
            sc3: 3
        }
    },
    methods:{
        contentToggleFirst(){
            this.contentTypeFirst = !this.contentTypeFirst
        },
        contentToggleSecond(){
            this.contentTypeSecond = !this.contentTypeSecond
        },
        contentToggleThird(){
            this.contentTypeThird = !this.contentTypeThird
        },
        accentFirst(){
            this.sc1 = this.sc1 + 0.2
        },
        normalFirst(){
            this.sc1 = 1
        },
        accentSecond(){
            this.sc2 = this.sc2 + 0.2
        },
        normalSecond(){
            this.sc2 = 1
        },
        accentThird(){
            this.sc3 = this.sc3 + 0.2
        },
        normalThird(){
            this.sc3 = 1
        }

    }
    
}
</script>
<style lang="">
    
</style>