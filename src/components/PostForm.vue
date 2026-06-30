<template lang="">
    <div class="form">
        <h2>Свяжитесь с нами</h2>
        <div>
            <form action="" class="form-container">
                <label for="" >
                    <input type="text" class="top-form" placeholder="ФИО">
                </label>
                <div class="bottom-forms">
                    <label for="">
                        <input 
                        type="text"  
                        class="bottom-form" 
                        placeholder="Email"
                        v-model="email"
                        @input="validateEmail">
                    </label>
                    
                    <label for="" >
                        <input type="text" class="bottom-form" placeholder="+7">
                    </label>
                    <span
                    v-if="!isEmailValid">*Неккоректный Email</span>
                </div>
                <input type="button" value="Отправить" class="send">
            
            </form>
        </div>
    </div>
</template>
<script>
export default {
    name:'PostForm',
    data(){
        return{
            email:'',
            isEmailValid:true
        }

    },
    methods: {
        validateEmail() {
      // Простая проверка на email
      this.isEmailValid = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(this.email);
      if (this.email.length === 0) {
        this.isEmailValid = true
        
      }
    },
    },
    
}
</script>
<style lang="">

    
</style>