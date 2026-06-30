<template>
  <html>
  <StartPage></StartPage> 
  <OurBennefits></OurBennefits>
  <OurServices></OurServices>
  <PostForm></PostForm>
  <HowWork></HowWork>
  <WorkSteps></WorkSteps>
  <ClientSlider></ClientSlider>
  
  <!--<img alt="Vue logo" src="./assets/logo.png">-->
  <!--<HelloWorld msg="Welcome to Your Vue.js App"/>-->
  </html>
</template>

<script>
//import HelloWorld from './components/HelloWorld.vue'
import StartPage from './components/StartPage.vue'
import OurBennefits from './components/OurBennefits.vue';
import OurServices from './components/OurServices.vue';
import PostForm from './components/PostForm.vue';
import HowWork from './components/HowWork.vue';
import WorkSteps from './components/WorkSteps.vue';
import ClientSlider from './components/ClientSlider.vue';



export default {
  name: 'App',
  components: {
    //HelloWorld
    StartPage,
    OurBennefits,
    OurServices, 
    PostForm, 
    HowWork, 
    WorkSteps, 
    ClientSlider


  }
}
</script>

<style>


</style>
