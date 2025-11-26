class Ratinho {
     constructor(){
         this.x=Math.random()*780;
         this.y=Math.random()*300+60;
         this.tamanho=30;
         this.imagem = new Image();
         this.imagem.src='ratinho.png'
    }
    desenhar(){
        cCtx.drawImage(this.imagem,
                       this.x,this.y,
                       this.tamanho,this.tamanho)
                    
    }
}