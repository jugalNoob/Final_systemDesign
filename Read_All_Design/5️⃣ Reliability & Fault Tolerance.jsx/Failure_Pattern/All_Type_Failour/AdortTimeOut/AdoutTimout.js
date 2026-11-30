function test(){

    try {
    let controller=new AbortController
    let single=controller.signal

    setTimeout(()=>{
        single.onabort()
    },5000)


    let cont=await fetch('' , {signal})

    } catch (error) {
        
    }
  

}